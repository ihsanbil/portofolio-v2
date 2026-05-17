import { NextResponse } from "next/server";
import { projectService } from "@/lib/services/projectService";

export async function GET() {
  try {
    const projects = await projectService.getProjects();
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    console.error("[API] GET /api/projects:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}
