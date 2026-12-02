"use client";

import { useInView } from "motion/react";
import React, { useRef, useState } from "react";
import { Button } from "../ui/button";
import { SiGithub, SiWechat } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  const [showWechat, setShowWechat] = useState(false);
  return (
    <div ref={ref} className="z-10">
      {show && (
        <>
          <Link href={config.social.github} target="_blank">
            <Button variant={"ghost"}>
              <SiGithub size={"24"} color={"#fff"} />
            </Button>
          </Link>
          <Button
            variant={"ghost"}
            onClick={() => setShowWechat(true)}
            aria-label="微信"
          >
            <SiWechat size={"24"} color={"#fff"} />
          </Button>
        </>
      )}
      {showWechat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setShowWechat(false)}
        >
          <div
            className="rounded-2xl bg-white p-4 text-center shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/wechat-qr.png"
              alt="微信二维码"
              className="h-56 w-56 object-contain"
            />
            <p className="mt-2 text-sm text-zinc-600">微信扫一扫，加我好友</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialMediaButtons;
