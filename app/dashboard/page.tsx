import { getSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Board, Column } from "@/lib/models"; 
import { redirect } from "next/navigation";
import KanbanBoard from "@/components/kaban-board";
import React from "react";

const Dashboard = async () => {
  const session = await getSession();
  if (!session?.user) redirect("/sign-in");

  await connectDB();

  // 1. ቦርዱን ፈልግ
  let boardData = await Board.findOne({
    userId: session.user.id,
    name: "job hunt",
  }).populate({
    path: "columns",
    populate: { path: "jobApplications" } // የውስጡንም ዳታ እንዲያመጣ
  }).lean();

  // 2. ቦርድ ካልተገኘ አዲስ አሰራር ተከተል
  if (!boardData) {
    console.log("Creating new board and columns...");

    // ሀ. መጀመሪያ ቦርዱን በባዶ ኮለምን ፍጠር (ይህ የቦርድ ID ይሰጠናለ)
    const tempBoard = await Board.create({
      userId: session.user.id,
      name: "job hunt",
      columns: [],
    });

    // ለ. አሁን የቦርዱን ID በመጠቀም ኮለምኖቹን ፍጠር
    const defaultColumns = [
      { name: "Wish List", order: 0, userId: session.user.id, boardId: tempBoard._id },
      { name: "Applied", order: 1, userId: session.user.id, boardId: tempBoard._id },
      { name: "Interviewing", order: 2, userId: session.user.id, boardId: tempBoard._id },
      { name: "Offer", order: 3, userId: session.user.id, boardId: tempBoard._id },
      { name: "Rejected", order: 4, userId: session.user.id, boardId: tempBoard._id },
    ];

    const createdColumns = await Column.insertMany(defaultColumns);
    const columnIds = createdColumns.map(col => col._id);

    // ሐ. አሁን ቦርዱን በኮለምን ID-ዎቹ አድሰው (Update)
    await Board.findByIdAndUpdate(tempBoard._id, {
      $set: { columns: columnIds }
    });

    // መ. ሙሉ ዳታውን ለገጹ እንዲሆን መልሰህ ፈልገው
    boardData = await Board.findById(tempBoard._id)
      .populate({
        path: "columns",
        populate: { path: "jobApplications" }
      }).lean();
  }

  const serializedBoard = JSON.parse(JSON.stringify(boardData));

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black">{serializedBoard.name}</h1>
          <p className="text-gray-600">Track your job application</p>
        </div>
        <KanbanBoard board={serializedBoard} userId={session.user.id} />
      </div>
    </div>
  );
};

export default Dashboard;