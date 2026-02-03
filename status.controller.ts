import { Request, Response } from "express";
import { getStatus } from "../services/status.service";

export async function checkStatus(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID is required"
      });
    }

    const data = await getStatus(id);

    if (!data) {  // <-- no .length here
      return res.status(404).json({
        success: false,
        message: "Status not found"
      });
    }

    return res.status(200).json({
      success: true,
      status: data
    });

  } catch (error) {
    console.error("Check status error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}
