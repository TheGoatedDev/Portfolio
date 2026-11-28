"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function ProjectGallery({
	images,
	title,
	className,
	sizes,
	priority = false,
}: {
	images: string[];
	title: string;
	className?: string;
	sizes: string;
	priority?: boolean;
}) {
	const [index, setIndex] = useState(0);
	const count = images.length;
	const go = (step: number) => setIndex((i) => (i + step + count) % count);

	return (
		<section
			aria-roledescription="carousel"
			aria-label={`${title} screenshots`}
		>
			<div
				className={cn(
					"relative overflow-hidden rounded-md bg-surface-lift border border-border/60",
					className,
				)}
			>
				{images.map((src, i) => (
					<div
						key={src}
						// biome-ignore lint/a11y/useSemanticElements: WAI-ARIA carousel slides are role="group"; a fieldset is for form controls.
						role="group"
						aria-roledescription="slide"
						aria-label={`${i + 1} of ${count}`}
						aria-hidden={i !== index}
						className={cn(
							"absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none",
							i === index ? "opacity-100" : "opacity-0",
						)}
					>
						<Image
							src={src}
							alt={`${title} screenshot ${i + 1} of ${count}`}
							fill
							sizes={sizes}
							className="object-cover"
							priority={priority && i === 0}
						/>
					</div>
				))}
			</div>

			{count > 1 ? (
				<div className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
					<GalleryButton label="Previous screenshot" onClick={() => go(-1)}>
						<ChevronLeft aria-hidden="true" className="size-4" />
					</GalleryButton>
					<GalleryButton label="Next screenshot" onClick={() => go(1)}>
						<ChevronRight aria-hidden="true" className="size-4" />
					</GalleryButton>
					<p
						aria-live="polite"
						className="ml-2 font-mono text-xs tracking-widest"
					>
						{index + 1} / {count}
					</p>
				</div>
			) : null}
		</section>
	);
}

function GalleryButton({
	label,
	onClick,
	children,
}: {
	label: string;
	onClick: () => void;
	children: React.ReactNode;
}) {
	return (
		<button
			type="button"
			aria-label={label}
			onClick={onClick}
			className="inline-flex size-9 items-center justify-center rounded-md border border-border/60 text-foreground transition-colors hover:text-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
		>
			{children}
		</button>
	);
}
