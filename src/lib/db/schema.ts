import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  pgEnum,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const mediaTypeEnum = pgEnum("media_type", [
  "movie",
  "tv",
  "anime",
  "documentary",
  "short",
]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const userPreferences = pgTable("user_preferences", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull()
    .unique(),
  preferredGenres: text("preferred_genres"), // JSON stringified
  preferredMoods: text("preferred_moods"), // JSON stringified
  preferredLanguages: text("preferred_languages"), // JSON stringified
  preferredPlatforms: text("preferred_platforms"), // JSON stringified
  lastWizardAnswers: text("last_wizard_answers"), // JSON stringified
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const watchlistItems = pgTable(
  "watchlist_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    tmdbId: integer("tmdb_id").notNull(),
    mediaType: mediaTypeEnum("media_type").notNull(),
    title: text("title").notNull(),
    posterPath: text("poster_path"),
    addedAt: timestamp("added_at").defaultNow().notNull(),
    notes: text("notes"),
    priority: integer("priority").default(0),
    isWatched: boolean("is_watched").default(false),
    watchedAt: timestamp("watched_at"),
    userRating: integer("user_rating"),
    listId: uuid("list_id").references(() => customLists.id, {
      onDelete: "set null",
    }),
    reminderAt: timestamp("reminder_at"),
  },
  (table) => [
    index("watchlist_user_idx").on(table.userId),
    uniqueIndex("watchlist_user_tmdb_idx").on(table.userId, table.tmdbId),
  ]
);

export const customLists = pgTable(
  "custom_lists",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    name: text("name").notNull(),
    description: text("description"),
    emoji: text("emoji").default("📋"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("custom_lists_user_idx").on(table.userId)]
);

export const ratingsReviews = pgTable(
  "ratings_reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    tmdbId: integer("tmdb_id").notNull(),
    mediaType: mediaTypeEnum("media_type").notNull(),
    rating: integer("rating").notNull(),
    review: text("review"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("ratings_user_tmdb_idx").on(table.userId, table.tmdbId),
  ]
);

export const randomizeHistory = pgTable(
  "randomize_history",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    tmdbId: integer("tmdb_id").notNull(),
    mediaType: mediaTypeEnum("media_type").notNull(),
    filters: text("filters"), // JSON stringified wizard answers
    score: integer("score"),
    wasAccepted: boolean("was_accepted").default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("history_user_idx").on(table.userId)]
);

export const cachedTitles = pgTable(
  "cached_titles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tmdbId: integer("tmdb_id").notNull().unique(),
    mediaType: mediaTypeEnum("media_type").notNull(),
    data: text("data").notNull(), // JSON stringified enriched title
    fetchedAt: timestamp("fetched_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at").notNull(),
  },
  (table) => [uniqueIndex("cached_titles_tmdb_idx").on(table.tmdbId)]
);

export const groupRooms = pgTable("group_rooms", {
  id: uuid("id").primaryKey().defaultRandom(),
  createdBy: uuid("created_by")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  isActive: boolean("is_active").default(true),
  mergedFilters: text("merged_filters"), // JSON stringified
  resultTmdbId: integer("result_tmdb_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});

export const groupMembers = pgTable(
  "group_members",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    roomId: uuid("room_id")
      .references(() => groupRooms.id, { onDelete: "cascade" })
      .notNull(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    preferences: text("preferences"), // JSON stringified wizard answers
    hasVoted: boolean("has_voted").default(false),
    joinedAt: timestamp("joined_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("group_members_room_user_idx").on(table.roomId, table.userId),
  ]
);
