import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/server/auth";
import { applyScheduledActivity, readDb, toPublicUser } from "@/lib/server/store";

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  applyScheduledActivity();
  const db = readDb();
  const nonAdminUsers = db.users.filter((u) => u.role !== "admin");
  const communityMembers = nonAdminUsers.filter(
    (u) => u.communityMember && u.status === "active",
  );
  const suspendedMembers = nonAdminUsers.filter((u) => u.status === "suspended");

  const topStones = [...db.stones]
    .sort((a, b) => b.viewsCount - a.viewsCount)
    .slice(0, 6);

  return NextResponse.json({
    metrics: {
      uniqueVisitorsInteracted: db.analytics.uniqueVisitorIds.length,
      totalInteractions: db.analytics.totalInteractions,
      totalPageViews: db.analytics.totalPageViews,
      communityMembersCount: communityMembers.length + (db.analytics.simulatedJoins || 0),
      totalRegisteredUsers: nonAdminUsers.length,
      permanentlyRemovedCount: db.permanentBans.length,
      suspendedCount: suspendedMembers.length,
      totalStones: db.stones.length,
      publishedStones: db.stones.filter((s) => s.published).length,
      totalPosts: db.posts.length,
      officialUpdatesCount: db.posts.filter((p) => p.isOfficialUpdate).length,
      totalInquiries: db.inquiries.length,
      newInquiriesCount: db.inquiries.filter((i) => i.status === "new").length,
      totalGeoBlocked: db.analytics.totalGeoBlocked,
    },
    interactionsByType: db.analytics.interactionsByType,
    blockedByCountry: db.analytics.blockedByCountry,
    daily: db.analytics.daily,
    recentEvents: db.analytics.recentEvents.slice(0, 25),
    topStones,
    recentInquiries: db.inquiries.slice(0, 5),
    recentAuditLogs: db.auditLogs.slice(0, 20),
    settings: db.settings,
    admin: toPublicUser(auth.user),
  });
}
