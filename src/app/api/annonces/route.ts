import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import cloudinary, { uploadBuffer, deleteResources } from "@/lib/cloudinary";

export async function GET() {
  try {
    // List all resources in the folder with context enabled
    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: "carxlab/annonces",
      max_results: 500,
      context: true,
    });
    
    const resources = result.resources || [];
    const annoncesMap: Record<string, any> = {};
    
    for (const item of resources) {
      const ctx = item.context?.custom || {};
      const carId = ctx.carid || ctx.carId;
      if (!carId) continue;
      
      if (!annoncesMap[carId]) {
        annoncesMap[carId] = {
          carId,
          marque: ctx.marque || "",
          modele: ctx.modele || "",
          prix: Number(ctx.prix) || 0,
          km: Number(ctx.km) || 0,
          annee: Number(ctx.annee) || 0,
          carburant: ctx.carburant || "",
          transmission: ctx.transmission || "",
          status: ctx.status || "stock", // stock / sold
          images: [],
        };
      }
      
      const type = ctx.type || "exterior";
      const isMain = String(ctx.ismain || ctx.isMain) === "true";
      
      annoncesMap[carId].images.push({
        url: item.secure_url,
        publicId: item.public_id,
        type,
        isMain,
        createdAt: item.created_at,
      });
    }
    
    // Convert to array and sort images for each vehicle
    const annonces = Object.values(annoncesMap).map((annonce: any) => {
      annonce.images.sort((a: any, b: any) => {
        if (a.isMain && !b.isMain) return -1;
        if (!a.isMain && b.isMain) return 1;
        if (a.type === "exterior" && b.type === "interior") return -1;
        if (a.type === "interior" && b.type === "exterior") return 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
      
      const mainImg = annonce.images.find((img: any) => img.isMain) || annonce.images[0];
      annonce.mainImage = mainImg ? mainImg.url : "";
      
      return annonce;
    });
    
    // Sort from newest to oldest based on car-timestamp inside carId
    annonces.sort((a: any, b: any) => {
      const tsA = Number(a.carId.replace("car-", "")) || 0;
      const tsB = Number(b.carId.replace("car-", "")) || 0;
      return tsB - tsA;
    });
    
    return NextResponse.json(annonces);
  } catch (error: any) {
    console.error("GET /api/annonces error:", error);
    return NextResponse.json(
      { error: "Failed to fetch annonces", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const isAuthenticated = cookieStore.has("carxlab_admin_session");
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }
    
    const formData = await request.formData();
    
    const carId = formData.get("carId") as string;
    const marque = formData.get("marque") as string;
    const modele = formData.get("modele") as string;
    const prix = formData.get("prix") as string;
    const km = formData.get("km") as string;
    const annee = formData.get("annee") as string;
    const carburant = formData.get("carburant") as string;
    const transmission = formData.get("transmission") as string;
    const status = (formData.get("status") as string) || "stock";
    const mainImageKey = formData.get("mainImageKey") as string;
    
    if (!carId || !marque || !modele) {
      return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 });
    }
    
    const uploadPromises: Promise<any>[] = [];
    
    for (const [key, value] of Array.from(formData.entries())) {
      if (value instanceof File) {
        const file = value as File;
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        
        const isExterior = key.startsWith("exterior_");
        const type = isExterior ? "exterior" : "interior";
        const isMain = key === mainImageKey ? "true" : "false";
        
        // Context object
        const context = {
          carId,
          marque,
          modele,
          prix,
          km,
          annee,
          carburant,
          transmission,
          status,
          type,
          isMain,
        };
        
        uploadPromises.push(uploadBuffer(buffer, "carxlab/annonces", context));
      }
    }
    
    await Promise.all(uploadPromises);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("POST /api/annonces error:", error);
    return NextResponse.json(
      { error: "Failed to upload announcement", details: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies();
    const isAuthenticated = cookieStore.has("carxlab_admin_session");
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }
    
    const body = await request.json();
    const {
      carId,
      marque,
      modele,
      prix,
      km,
      annee,
      carburant,
      transmission,
      status,
      mainImagePublicId,
      images,
    } = body;
    
    if (!carId || !images || !Array.isArray(images)) {
      return NextResponse.json({ error: "Paramètres invalides" }, { status: 400 });
    }
    
    const updatePromises = images.map((img: any) => {
      const isMain = img.publicId === mainImagePublicId ? "true" : "false";
      
      const context = {
        carId,
        marque,
        modele,
        prix: String(prix),
        km: String(km),
        annee: String(annee),
        carburant,
        transmission,
        status,
        type: img.type,
        isMain,
      };
      
      const contextString = Object.entries(context)
        .map(([k, v]) => `${k}=${v}`)
        .join("|");
      
      return cloudinary.uploader.add_context(contextString, [img.publicId]);
    });
    
    await Promise.all(updatePromises);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("PUT /api/annonces error:", error);
    return NextResponse.json(
      { error: "Failed to update metadata", details: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const cookieStore = await cookies();
    const isAuthenticated = cookieStore.has("carxlab_admin_session");
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }
    
    const url = new URL(request.url);
    const carId = url.searchParams.get("carId");
    
    if (!carId) {
      return NextResponse.json({ error: "carId manquant" }, { status: 400 });
    }
    
    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: "carxlab/annonces",
      max_results: 500,
      context: true,
    });
    
    const resources = result.resources || [];
    const publicIdsToDelete: string[] = [];
    
    for (const item of resources) {
      const ctx = item.context?.custom || {};
      const itemCarId = ctx.carid || ctx.carId;
      if (itemCarId === carId) {
        publicIdsToDelete.push(item.public_id);
      }
    }
    
    if (publicIdsToDelete.length > 0) {
      await deleteResources(publicIdsToDelete);
    }
    
    return NextResponse.json({ success: true, deletedCount: publicIdsToDelete.length });
  } catch (error: any) {
    console.error("DELETE /api/annonces error:", error);
    return NextResponse.json(
      { error: "Failed to delete announcement", details: error.message },
      { status: 500 }
    );
  }
}
