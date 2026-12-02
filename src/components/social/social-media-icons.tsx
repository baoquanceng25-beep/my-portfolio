"use client";

import { useInView } from "motion/react";
import React, { useRef, useState } from "react";
import { Button } from "../ui/button";
import { SiGithub, SiWechat } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";
import { X } from "lucide-react";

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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60"
          onClick={() => setShowWechat(false)}
        >
          <div
            className="relative rounded-2xl bg-white p-4 text-center shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowWechat(false)}
              aria-label="关闭"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-500"
            >
              <X size={16} />
            </button>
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
