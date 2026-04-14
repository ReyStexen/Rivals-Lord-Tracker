import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { sdk } from "./_core/sdk";
import { z } from "zod";
import * as db from "./db";
import { fetchPlayerStats, getHeroThumbnailUrl } from "./marvelApi";
import { HEROES, getTierProgress, getUpcomingRewards } from "../shared/proficiency";
import { TRPCError } from "@trpc/server";
import { ONE_YEAR_MS } from "@shared/const";
import { sendEmail, generatePasswordResetEmailHTML } from "./_core/email";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),

    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),

    register: publicProcedure
      .input(
        z.object({
          uid: z.string().min(1, "UID is required").max(64),
          password: z.string().min(6, "Password must be at least 6 characters").max(128),
          displayName: z.string().max(64).optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const user = await db.registerUser(input.uid, input.password, input.displayName);
          if (!user) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Registration failed" });

          // Create session
          const sessionToken = await sdk.createSessionToken(user.openId, {
            name: user.name || user.openId,
            expiresInMs: ONE_YEAR_MS,
          });

          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

          return {
            success: true,
            user: { id: user.id, uid: user.openId, name: user.name },
          };
        } catch (error: any) {
          if (error.message === "UID already registered") {
            throw new TRPCError({ code: "CONFLICT", message: "This UID is already registered" });
          }
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Registration failed" });
        }
      }),

    login: publicProcedure
      .input(
        z.object({
          uid: z.string().min(1),
          password: z.string().min(1),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const user = await db.verifyCredentials(input.uid, input.password);
        if (!user) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid UID or password" });
        }

        const sessionToken = await sdk.createSessionToken(user.openId, {
          name: user.name || user.openId,
          expiresInMs: ONE_YEAR_MS,
        });

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

        return {
          success: true,
          user: { id: user.id, uid: user.openId, name: user.name },
        };
      }),

    linkDiscord: protectedProcedure
      .input(z.object({ discordId: z.string().min(1) }))
      .mutation(async ({ input, ctx }) => {
        await db.linkDiscordId(ctx.user.id, input.discordId);
        return { success: true };
      }),
  }),

  heroes: router({
    /** Get all heroes with their proficiency progress for the current user */
    myProgress: protectedProcedure.query(async ({ ctx }) => {
      const progress = await db.getHeroProgressForUser(ctx.user.id);
      const progressMap = new Map(progress.map(p => [p.heroId, p]));

      return HEROES.map(hero => {
        const p = progressMap.get(hero.id);
        const level = p?.level ?? 1;
        const currentXp = p?.currentXp ?? 0;
        const tierInfo = getTierProgress(level, currentXp);
        const upcomingRewards = getUpcomingRewards(level);

        return {
          heroId: hero.id,
          heroName: hero.name,
          role: hero.role,
          ...tierInfo,
          upcomingRewards,
          hasProgress: !!p,
          updatedAt: p?.updatedAt ?? null,
        };
      });
    }),

    /** Update a single hero's proficiency */
    updateProgress: protectedProcedure
      .input(
        z.object({
          heroId: z.number(),
          level: z.number().min(1).max(70),
          currentXp: z.number().min(0),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const hero = HEROES.find(h => h.id === input.heroId);
        if (!hero) throw new TRPCError({ code: "NOT_FOUND", message: "Hero not found" });

        const result = await db.upsertHeroProgress(
          ctx.user.id,
          input.heroId,
          input.level,
          input.currentXp
        );

        const tierInfo = getTierProgress(input.level, input.currentXp);
        return {
          ...result,
          ...tierInfo,
          heroName: hero.name,
          role: hero.role,
        };
      }),

    /** Batch update multiple heroes at once */
    batchUpdate: protectedProcedure
      .input(
        z.array(
          z.object({
            heroId: z.number(),
            level: z.number().min(1).max(70),
            currentXp: z.number().min(0),
          })
        )
      )
      .mutation(async ({ input, ctx }) => {
        const results = [];
        for (const item of input) {
          const result = await db.upsertHeroProgress(
            ctx.user.id,
            item.heroId,
            item.level,
            item.currentXp
          );
          results.push(result);
        }
        return { success: true, updated: results.length };
      }),
  }),

  /** Fetch enrichment data from MarvelRivalsAPI */
  playerApi: router({
    /** Get player info + hero match stats from MarvelRivalsAPI */
    getStats: protectedProcedure
      .input(z.object({ season: z.number().optional() }).optional())
      .query(async ({ ctx, input }) => {
        const uid = ctx.user.openId;
        const data = await fetchPlayerStats(uid, input?.season);

        if (!data) {
          return {
            available: false,
            player: null,
            heroStats: [],
          };
        }

        const heroStats = (data.heroes_ranked || []).map(h => ({
          heroId: h.hero_id,
          heroName: h.hero_name,
          thumbnail: getHeroThumbnailUrl(h.hero_thumbnail),
          matches: h.matches,
          wins: h.wins,
          kills: h.kills,
          deaths: h.deaths,
          assists: h.assists,
          playTime: h.play_time,
          damage: h.damage,
          heal: h.heal,
          kda: h.deaths > 0
            ? ((h.kills + h.assists) / h.deaths).toFixed(2)
            : (h.kills + h.assists).toFixed(2),
          winRate: h.matches > 0
            ? ((h.wins / h.matches) * 100).toFixed(1) + "%"
            : "0%",
        }));

        return {
          available: true,
          player: {
            uid: data.uid,
            name: data.player?.name || data.name,
            level: data.player?.level,
            icon: data.player?.icon?.player_icon
              ? `${getHeroThumbnailUrl(data.player.icon.player_icon)}`
              : null,
            rank: data.player?.rank || null,
          },
          heroStats,
        };
      }),
  }),

  /** Account settings */
  account: router({
    updateDisplayName: protectedProcedure
      .input(
        z.object({
          displayName: z.string().min(1, "Display name cannot be empty").max(28, "Display name must be 28 characters or less"),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const updated = await db.updateDisplayName(ctx.user.id, input.displayName);
          if (!updated) throw new Error("Failed to update display name");
          return {
            success: true,
            displayName: updated.displayName,
          };
        } catch (error: any) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: error.message || "Failed to update display name",
          });
        }
      }),

    updateEmail: protectedProcedure
      .input(
        z.object({
          email: z.string().email("Invalid email address"),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const updated = await db.updateEmail(ctx.user.id, input.email);
          if (!updated) throw new Error("Failed to update email");
          return {
            success: true,
            email: updated.email,
          };
        } catch (error: any) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: error.message || "Failed to update email",
          });
        }
      }),

    changePassword: protectedProcedure
      .input(
        z.object({
          currentPassword: z.string().min(1, "Current password is required"),
          newPassword: z.string().min(8, "New password must be at least 8 characters"),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const user = await db.getUserById(ctx.user.id);
          if (!user || !user.passwordHash) {
            throw new TRPCError({ code: "UNAUTHORIZED", message: "User not found" });
          }

          const bcrypt = await import("bcryptjs");
          const isValid = await bcrypt.default.compare(input.currentPassword, user.passwordHash);
          if (!isValid) {
            throw new TRPCError({ code: "UNAUTHORIZED", message: "Current password is incorrect" });
          }

          await db.updatePassword(ctx.user.id, input.newPassword);
          return { success: true };
        } catch (error: any) {
          if (error instanceof TRPCError) throw error;
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: error.message || "Failed to change password",
          });
        }
      }),

    requestPasswordReset: publicProcedure
      .input(
        z.object({
          email: z.string().email("Invalid email address"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const user = await db.getUserByEmail(input.email);
          if (!user) {
            // Return success even if user doesn't exist (security best practice)
            return { success: true, message: "If email exists, reset link has been sent" };
          }

          const token = await db.createPasswordResetToken(user.id);
          const resetUrl = `${process.env.VITE_FRONTEND_URL || "http://localhost:5173"}/reset-password?token=${token}`;
          const displayName = user.displayName || user.name || user.openId;

          // Generate Marvel Rivals themed email
          const emailHtml = generatePasswordResetEmailHTML(resetUrl, displayName);

          // Send email via Manus Forge
          const emailSent = await sendEmail({
            to: input.email,
            subject: "Reset Your Marvel Rivals Tracker Password",
            html: emailHtml,
          });

          if (emailSent) {
            console.log(`[Password Reset] Email sent to ${input.email}`);
          } else {
            console.warn(`[Password Reset] Failed to send email to ${input.email}, but token was created`);
          }

          return { success: true, message: "If email exists, reset link has been sent" };
        } catch (error: any) {
          console.error("[Password Reset] Error:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to process password reset request",
          });
        }
      }),

    resetPassword: publicProcedure
      .input(
        z.object({
          token: z.string().min(1, "Reset token is required"),
          newPassword: z.string().min(8, "Password must be at least 8 characters"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const resetToken = await db.verifyPasswordResetToken(input.token);
          if (!resetToken) {
            throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid or expired reset token" });
          }

          await db.updatePassword(resetToken.userId, input.newPassword);
          await db.consumePasswordResetToken(input.token);

          return { success: true, message: "Password has been reset successfully" };
        } catch (error: any) {
          if (error instanceof TRPCError) throw error;
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: error.message || "Failed to reset password",
          });
        }
      }),

    setFavoriteHero: protectedProcedure
      .input(
        z.object({
          heroId: z.number().int().positive().nullable(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const updated = await db.setFavoriteHero(ctx.user.id, input.heroId);
          if (!updated) throw new Error("Failed to set favorite hero");
          return {
            success: true,
            favoriteHeroId: updated.favoriteHeroId,
          };
        } catch (error: any) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: error.message || "Failed to set favorite hero",
          });
        }
      }),

    getFavoriteHero: protectedProcedure.query(async ({ ctx }) => {
      try {
        const favoriteHeroId = await db.getFavoriteHeroId(ctx.user.id);
        return { favoriteHeroId };
      } catch (error: any) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to get favorite hero",
        });
      }
    }),
  }),

  /** Public endpoint for Discord bot to query hero progress */
  discord: router({
    getHeroProgress: publicProcedure
      .input(
        z.object({
          discordId: z.string().optional(),
          uid: z.string().optional(),
          heroName: z.string(),
        })
      )
      .query(async ({ input }) => {
        let user;
        if (input.discordId) {
          user = await db.getUserByDiscordId(input.discordId);
        } else if (input.uid) {
          user = await db.getUserByOpenId(input.uid);
        }

        if (!user) {
          return { found: false, message: "User not found. Make sure your account is linked." };
        }

        const heroLower = input.heroName.toLowerCase();
        const hero = HEROES.find(h => h.name.toLowerCase() === heroLower);
        if (!hero) {
          return { found: false, message: `Hero "${input.heroName}" not found.` };
        }

        const progress = await db.getHeroProgressForUserAndHero(user.id, hero.id);
        const level = progress?.level ?? 1;
        const currentXp = progress?.currentXp ?? 0;
        const tierInfo = getTierProgress(level, currentXp);
        const upcomingRewards = getUpcomingRewards(level, 2);

        return {
          found: true,
          playerName: user.name || user.openId,
          heroName: hero.name,
          heroRole: hero.role,
          level,
          currentXp,
          rankTitle: tierInfo.rankTitle,
          tierProgressPercent: tierInfo.tierProgressPercent,
          levelProgressPercent: tierInfo.levelProgressPercent,
          xpForThisLevel: tierInfo.xpForThisLevel,
          nextTier: tierInfo.nextTier?.name || "MAX",
          levelsToNextTier: tierInfo.levelsToNextTier,
          upcomingRewards,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
