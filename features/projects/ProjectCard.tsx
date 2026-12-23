'use client';

import * as React from 'react';
import { ArrowUpRight, FolderOpen, Star, GitFork, Calendar, Github, Code2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ArchitectureDecisionRecord, WarStory, TelemetryMatrix, TestingHygiene } from '@/types';

export interface DynamicProject {
  id: string;
  name: string;
  displayName: string;
  summary: string;
  language: string;
  langColor: string;
  stars: number;
  forks: number;
  updatedAt: string;
  rawDate: string;
  githubUrl: string;
  tech: string[];
  coverColor: string;
  problem?: string;
  solution?: string;
  features?: string[];
  learnings?: string;
  future?: string[];
  videoUrl?: string;
  videoDuration?: string;
  previewImage?: string;
  captionsUrl?: string;
  adr?: ArchitectureDecisionRecord;
  warStory?: WarStory;
  telemetry?: TelemetryMatrix;
  testingHygiene?: TestingHygiene;
}

interface ProjectCardProps {
  project: DynamicProject;
  onOpenDetails: (project: DynamicProject) => void;
}

export function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between p-6 rounded-xl border border-[#39FF14]/20 bg-[#060806]/80 hover:bg-[#060806] hover:border-[#39FF14]/60 transition-all duration-300 shadow-[0_0_20px_rgba(57,255,20,0.08)] hover:shadow-[0_0_28px_rgba(57,255,20,0.2)] relative backdrop-blur-md">
      {/* Top Color Accent */}
      <div
        className={cn(
          'absolute top-0 left-0 right-0 h-1 rounded-t-xl transition-all duration-300 opacity-70 group-hover:opacity-100',
          project.coverColor,
        )}
      />

      <div>
        {/* Header: Folder Icon + External GitHub */}
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 rounded-lg bg-[#39FF14]/10 text-[#39FF14] group-hover:bg-[#39FF14]/20 transition-colors">
            <FolderOpen className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md text-muted-foreground hover:text-[#39FF14] hover:bg-[#39FF14]/10 transition-colors"
              title={`View ${project.displayName} source code on GitHub`}
              aria-label={`View ${project.displayName} source code on GitHub`}
            >
              <Github className="w-4 h-4" />
            </a>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-[#39FF14] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-heading font-bold text-foreground mb-2 group-hover:text-[#39FF14] transition-colors line-clamp-1">
          {project.displayName}
        </h3>

        {/* Summary / Description */}
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
          {project.summary}
        </p>
      </div>

      <div>
        {/* Meta Info: Primary Language, Stars, Last Updated */}
        <div className="flex items-center justify-between gap-2 mb-4 pt-3 border-t border-border/20 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className={cn('w-2.5 h-2.5 rounded-full', project.langColor)} />
            <span className="text-foreground/90 font-medium">{project.language}</span>
          </div>

          <div className="flex items-center gap-3 text-muted-foreground text-xs">
            {project.stars > 0 && (
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="w-3 h-3 fill-amber-400" />
                {project.stars}
              </span>
            )}
            {project.forks > 0 && (
              <span className="flex items-center gap-1">
                <GitFork className="w-3 h-3" />
                {project.forks}
              </span>
            )}
            <span className="flex items-center gap-1 text-muted-foreground/80">
              <Calendar className="w-3 h-3" />
              {project.updatedAt}
            </span>
          </div>
        </div>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 3).map((item) => (
            <span
              key={item}
              className="text-xs font-semibold bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/30 px-2 py-0.5 rounded"
            >
              {item}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-xs font-semibold text-muted-foreground px-1.5 py-0.5">
              +{project.tech.length - 3} more
            </span>
          )}
        </div>

        {/* Accessible button (no nested clickable div) */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#39FF14] uppercase hover:underline decoration-1 transition-all cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5" />
            View Project Details
          </button>
        </div>
      </div>
    </article>
  );
}
