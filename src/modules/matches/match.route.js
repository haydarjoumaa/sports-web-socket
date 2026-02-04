import { Router } from "express";
import { createMatchSchema } from "../../validation/matches.js";
import { matches } from "../../db/schema.js";
import { getMatchStatus } from "../../utils/match-status.js";
import { db } from "../../db/db.js";

export const matchRouter = Router();

// Example route
matchRouter.get("/", (req, res) => {
  res.status(200).send("Match route is working!");
});

matchRouter.post("/", async (req, res) => {
  // Handle creating a new match

  const parsed = createMatchSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).send(parsed.error);
  }
  try {
    const [event] = await db
      .insert(matches)
      .values({
        ...parsed.data,
        startTime: new Date(parsed.data.startTime),
        endTime: new Date(parsed.data.endTime),
        homeScore: parsed.data.homeScore ?? 0,
        awayScore: parsed.data.awayScore ?? 0,
        status: getMatchStatus(parsed.data.startTime, parsed.data.endTime),
      })
      .returning();
    res.status(201).json(event);
  } catch (error) {
    console.error("Error creating match:", error);
    return res.status(500).send("Internal server error");
  }
  res.status(201).send("Match created!");
});

export default matchRouter;
