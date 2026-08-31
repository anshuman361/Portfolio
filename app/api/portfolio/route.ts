import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { defaultPortfolioData } from "@/data/defaultPortfolio";
import { PortfolioData } from "@/types/portfolio";

const dataFilePath = path.join(process.cwd(), "data", "portfolio.json");

export async function GET() {
  try {
    if (fs.existsSync(dataFilePath)) {
      const fileData = fs.readFileSync(dataFilePath, "utf8");
      const parsedData = JSON.parse(fileData);
      return NextResponse.json({ success: true, data: parsedData });
    }
    return NextResponse.json({ success: true, data: defaultPortfolioData });
  } catch (error) {
    console.error("Error reading portfolio data:", error);
    return NextResponse.json({ success: true, data: defaultPortfolioData });
  }
}

export async function POST(request: Request) {
  try {
    const updatedData: PortfolioData = await request.json();
    
    // Ensure data directory exists
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(dataFilePath, JSON.stringify(updatedData, null, 2), "utf8");
    return NextResponse.json({ success: true, message: "Portfolio saved successfully!", data: updatedData });
  } catch (error) {
    console.error("Error saving portfolio data:", error);
    return NextResponse.json({ success: false, message: "Failed to save portfolio data" }, { status: 500 });
  }
}
