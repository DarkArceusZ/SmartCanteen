"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "xtreme-ui";

export default function RestaurantError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
	useEffect(() => {
		console.error("Restaurant page error:", error);
	}, [error]);

	return (
		<div
			style={{
				minHeight: "100dvh",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				gap: "14px",
				padding: "24px",
				textAlign: "center",
				background: "var(--colorBackgroundPrimary)",
				color: "var(--colorContentPrimary)",
			}}>
			<h1 style={{ margin: 0, fontSize: "1.6rem" }}>Unable to load menu</h1>
			<p style={{ margin: 0, maxWidth: "420px", color: "var(--colorContentSecondary)", lineHeight: 1.5 }}>
				We could not reach the canteen database right now. Please try again in a moment.
			</p>
			<div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
				<Button label="Try again" onClick={() => reset()} />
				<Link
					href="/"
					style={{
						display: "inline-flex",
						alignItems: "center",
						padding: "10px 18px",
						borderRadius: "10px",
						border: "1px solid rgba(150,150,150,0.35)",
						color: "var(--colorContentPrimary)",
						textDecoration: "none",
						fontSize: "0.9rem",
						fontWeight: 500,
					}}>
					Back to home
				</Link>
			</div>
		</div>
	);
}
