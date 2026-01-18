// pages/api/properties/[id].ts
import type { NextApiRequest, NextApiResponse } from "next";
import { mockData } from "./properties";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (!id || Array.isArray(id)) {
    return res.status(400).json({ message: "Invalid property ID" });
  }

  const property = mockData.find((p) => p.id === id); // ← compare with id, NOT name

  if (!property) {
    return res.status(404).json({
      message: `Property with ID "${id}" not found`,
    });
  }

  res.status(200).json(property);
}
