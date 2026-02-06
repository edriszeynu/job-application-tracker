"use client"

import React, { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

type Tab = "organize" | "started" | "board"

const ImageTab = () => {
  const [activeTab, setActiveTab] = useState<Tab>("organize")

  return (
    <section className="bg-gray-50 py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">

          {/* Tabs */}
          <div className="mb-12 flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => setActiveTab("organize")}
              variant={activeTab === "organize" ? "default" : "outline"}
              className="rounded-full px-6"
            >
              Organize Applications
            </Button>

            <Button
              onClick={() => setActiveTab("started")}
              variant={activeTab === "started" ? "default" : "outline"}
              className="rounded-full px-6"
            >
              Get Started
            </Button>

            <Button
              onClick={() => setActiveTab("board")}
              variant={activeTab === "board" ? "default" : "outline"}
              className="rounded-full px-6"
            >
              Manage Boards
            </Button>
          </div>

          {/* Images */}
          <div className="grid gap-8 md:grid-cols-3">
            <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
              {activeTab === "organize" && (
                <Image
                  src="/image1.png"
                  alt="Organize applications"
                  width={800}
                  height={1200}
                  className="w-full object-cover"
                />
              )}
            </div>

            <div className="overflow-hidden rounded-xl border bg-white shadow-lg md:scale-105">
              {activeTab === "started" && (
                <Image
                  src="/image2.png"
                  alt="Get started quickly"
                  width={800}
                  height={1200}
                  className="w-full object-cover"
                />
              )}
            </div>

            <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
              {activeTab === "board" && (
                <Image
                  src="/image.png"
                  alt="Manage boards"
                  width={800}
                  height={1200}
                  className="w-full object-cover"
                />
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ImageTab
