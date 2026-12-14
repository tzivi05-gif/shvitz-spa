import { NextResponse } from "next/server";
import { staffOpsUrl } from "@/data/staff";

function redirectToStaffOps() {
  return NextResponse.redirect(staffOpsUrl, 307);
}

export function GET() {
  return redirectToStaffOps();
}

export function HEAD() {
  return redirectToStaffOps();
}
