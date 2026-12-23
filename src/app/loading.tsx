"use client";

import { use } from "react";

import { PublicPage } from "@/components/app-shell";
import { ExploreSkeleton } from "@/components/explore/skeleton";
import { PageSkeleton } from "@/components/loader";

export default function Loading() {
  return use(PublicPage) ? <ExploreSkeleton /> : <PageSkeleton />;
}
