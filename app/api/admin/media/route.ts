import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getMediaList,
  updateMediaItem,
  addMediaItem,
  deleteMediaItem,
  MediaItem,
} from "@/lib/admin-store";

export async function GET() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const media = await getMediaList();
    return NextResponse.json({ success: true, media });
  } catch (error) {
    console.error("Error fetching media list:", error);
    return NextResponse.json(
      { error: "Failed to load media list." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();

    // Case 1: Bulk update array of media
    if (Array.isArray(body.media)) {
      for (const item of body.media as MediaItem[]) {
        if (item && item.id) {
          await updateMediaItem(item.id, item);
        }
      }
      const updatedList = await getMediaList();
      return NextResponse.json({
        success: true,
        message: "All media SEO settings updated successfully!",
        media: updatedList,
      });
    }

    // Case 2: Add new media item
    if (body.action === "add" && body.item) {
      const newItem = body.item as MediaItem;
      if (!newItem.id || !newItem.src || !newItem.title) {
        return NextResponse.json(
          { error: "Image ID, Title, and Image Source URL are required." },
          { status: 400 }
        );
      }
      await addMediaItem(newItem);
      const updatedList = await getMediaList();
      return NextResponse.json({
        success: true,
        message: `New media item '${newItem.title}' added successfully!`,
        media: updatedList,
      });
    }

    // Case 3: Update single media item
    const { id, title, alt, focusKeyword, caption, description, usedIn, src } = body;
    if (!id) {
      return NextResponse.json({ error: "Media ID is required." }, { status: 400 });
    }

    const updated = await updateMediaItem(id, {
      title,
      alt,
      focusKeyword,
      caption,
      description,
      usedIn,
      src,
    });

    return NextResponse.json({
      success: true,
      message: `Image SEO for '${updated.title || id}' updated successfully!`,
      item: updated,
    });
  } catch (error) {
    console.error("Error updating media SEO:", error);
    return NextResponse.json(
      { error: "Failed to save media SEO settings." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Media ID is required." }, { status: 400 });
    }

    await deleteMediaItem(id);
    const updatedList = await getMediaList();
    return NextResponse.json({
      success: true,
      message: "Media item removed successfully.",
      media: updatedList,
    });
  } catch (error) {
    console.error("Error deleting media item:", error);
    return NextResponse.json(
      { error: "Failed to delete media item." },
      { status: 500 }
    );
  }
}
