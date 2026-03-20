"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { ArrowLeft, Plus, X, Sparkles, Loader2, Search, ImagePlus, Link as LinkIcon } from "lucide-react"
import Link from "next/link"
import { useProducts, CreateProductData } from "@/hooks/useProducts"

const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().min(0, "Price must be a positive number"),
  image: z.string().min(1, "Add an image: enter a URL or upload from device"),
  category: z.enum(["skincare", "makeup", "haircare", "fragrance"], {
    required_error: "Please select a category",
  }),
  collection: z.string().min(1, "Collection is required"),
  type: z.enum(["cleanser", "serum", "moisturizer", "sunscreen", "toner", "mask", "makeup", "fragrance", "haircare", "accessory"], {
    required_error: "Please select a type",
  }),
  in_stock: z.boolean().default(true),
  sizes: z.array(z.string()).min(1, "At least one size is required"),
  colors: z.array(z.string()).min(1, "At least one color is required"),
  // SEO Fields
  meta_title: z.string().optional(),
  meta_description: z.string().optional(),
  meta_keywords: z.string().optional(),
  og_title: z.string().optional(),
  og_description: z.string().optional(),
})

type ProductForm = {
  name: string
  description: string
  price: number
  image: string
  category: "skincare" | "makeup" | "haircare" | "fragrance"
  collection: string
  type: "cleanser" | "serum" | "moisturizer" | "sunscreen" | "toner" | "mask" | "makeup" | "fragrance" | "haircare" | "accessory"
  in_stock: boolean
  sizes: string[]
  colors: string[]
  meta_title?: string
  meta_description?: string
  meta_keywords?: string
  og_title?: string
  og_description?: string
}

const defaultSizes = ["15ml", "30ml", "50ml", "100ml", "200ml", "250ml", "Single Use", "Travel Size"]
const defaultColors = ["Clear", "Ivory", "Beige", "Warm Beige", "Honey", "Caramel", "Cocoa", "Black", "Brown", "Rose", "Coral"]

const MAX_IMAGE_SIZE_MB = 2
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"]

export default function AddProduct() {
  const [loading, setLoading] = useState(false)
  const [generatingDescription, setGeneratingDescription] = useState(false)
  const [generatingSEO, setGeneratingSEO] = useState(false)
  const router = useRouter()
  const { createProduct } = useProducts()

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      in_stock: true,
      sizes: ["M"],
      colors: ["Red"],
    },
  })

  const { fields: sizeFields, append: appendSize, remove: removeSize } = useFieldArray({
    control: control as never,
    name: "sizes" as never,
  })

  const { fields: colorFields, append: appendColor, remove: removeColor } = useFieldArray({
    control: control as never,
    name: "colors" as never,
  })

  const generateDescription = async () => {
    const name = watch("name")
    const category = watch("category")
    const type = watch("type")
    const collection = watch("collection")
    const colors = watch("colors")
    const sizes = watch("sizes")

    if (!name) {
      alert("Please enter a product name first")
      return
    }

    setGeneratingDescription(true)
    try {
      const response = await fetch("/api/generate-description", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName: name,
          category,
          type,
          collection,
          colors: colors?.filter(Boolean),
          sizes: sizes?.filter(Boolean),
        }),
      })

      const data = await response.json()
      
      if (data.description) {
        setValue("description", data.description, { shouldValidate: true })
      } else {
        alert(data.error || "Failed to generate description")
      }
    } catch (error) {
      console.error("Error generating description:", error)
      alert("Failed to generate description. Please try again.")
    } finally {
      setGeneratingDescription(false)
    }
  }

  const generateSEO = async () => {
    const name = watch("name")
    const description = watch("description")
    const category = watch("category")
    const type = watch("type")
    const collection = watch("collection")
    const colors = watch("colors")
    const sizes = watch("sizes")
    const price = watch("price")

    if (!name) {
      alert("Please enter a product name first")
      return
    }

    setGeneratingSEO(true)
    try {
      const response = await fetch("/api/generate-seo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName: name,
          description,
          category,
          type,
          collection,
          colors: colors?.filter(Boolean),
          sizes: sizes?.filter(Boolean),
          price,
        }),
      })

      const data = await response.json()
      
      if (data.success && data.seo) {
        setValue("meta_title", data.seo.meta_title || "", { shouldValidate: true })
        setValue("meta_description", data.seo.meta_description || "", { shouldValidate: true })
        setValue("meta_keywords", data.seo.meta_keywords || "", { shouldValidate: true })
        setValue("og_title", data.seo.og_title || "", { shouldValidate: true })
        setValue("og_description", data.seo.og_description || "", { shouldValidate: true })
      } else {
        alert(data.error || "Failed to generate SEO")
      }
    } catch (error) {
      console.error("Error generating SEO:", error)
      alert("Failed to generate SEO. Please try again.")
    } finally {
      setGeneratingSEO(false)
    }
  }

  const onSubmit = async (data: ProductForm) => {
    setLoading(true)
    try {
      // Prepare product data with SEO fields
      const productData = {
        name: data.name,
        description: data.description,
        price: data.price,
        image: data.image,
        category: data.category,
        collection: data.collection,
        type: data.type,
        in_stock: data.in_stock,
        sizes: data.sizes.filter(Boolean),
        colors: data.colors.filter(Boolean),
        // SEO fields - convert empty strings to null for database
        meta_title: data.meta_title?.trim() || null,
        meta_description: data.meta_description?.trim() || null,
        meta_keywords: data.meta_keywords?.trim() || null,
        og_title: data.og_title?.trim() || null,
        og_description: data.og_description?.trim() || null,
      }
      
      const result = await createProduct(productData)
      if (result.success) {
        router.push("/admin")
      }
    } catch (error) {
      console.error("Error creating product:", error)
    } finally {
      setLoading(false)
    }
  }

  const addSize = () => {
    appendSize("")
  }

  const addColor = () => {
    appendColor("")
  }

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      alert("Please choose a JPEG, PNG, WebP or GIF image.")
      return
    }
    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      alert(`Image must be under ${MAX_IMAGE_SIZE_MB} MB.`)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result as string
      setValue("image", dataUrl, { shouldValidate: true })
    }
    reader.readAsDataURL(file)
    e.target.value = ""
  }

  const imageValue = watch("image")
  const clearImage = () => {
    setValue("image", "", { shouldValidate: true })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link
          href="/admin"
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add Beauty Product</h1>
          <p className="text-gray-600">Add a new product to GlowNest</p>
        </div>
      </div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-md border border-[#E8E0D5]/60 p-6"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Name *
              </label>
              <input
                {...register("name")}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                placeholder="Enter product name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price (PKR) *
              </label>
              <input
                {...register("price", { valueAsNumber: true })}
                type="number"
                step="0.01"
                min="0"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                placeholder="0.00"
              />
              {errors.price && (
                <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Description *
              </label>
              <button
                type="button"
                onClick={generateDescription}
                disabled={generatingDescription}
                className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-[#D4AF37] text-white rounded-lg hover:bg-[#B8962E] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                {generatingDescription ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>AI Generate</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              {...register("description")}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
              placeholder="Enter product description or click 'AI Generate' to create one automatically"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product image *
            </label>
            <p className="text-xs text-gray-500 mb-2">Enter a URL or upload an image from your device.</p>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <LinkIcon className="h-4 w-4 text-gray-500 shrink-0" />
                <input
                  {...register("image")}
                  type="url"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 shrink-0">or</span>
                <label className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors border-dashed">
                  <ImagePlus className="h-5 w-5 text-[#D4AF37]" />
                  <span className="text-sm font-medium text-gray-700">Upload from device</span>
                  <input
                    type="file"
                    accept={ACCEPTED_IMAGE_TYPES.join(",")}
                    className="hidden"
                    onChange={handleImageFileChange}
                  />
                </label>
              </div>
              {imageValue && (
                <div className="flex items-start gap-3 p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E0D5]">
                  <img
                    src={imageValue}
                    alt="Preview"
                    className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-600 truncate">
                      {imageValue.startsWith("data:") ? "Image from device" : "Image from URL"}
                    </p>
                    <button
                      type="button"
                      onClick={clearImage}
                      className="mt-1 text-sm text-red-600 hover:text-red-800"
                    >
                      Remove image
                    </button>
                  </div>
                </div>
              )}
            </div>
            {errors.image && (
              <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>
            )}
          </div>

          {/* Category and Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                {...register("category")}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
              >
                <option value="">Select category</option>
                <option value="skincare">Skincare</option>
                <option value="makeup">Makeup</option>
                <option value="haircare">Haircare</option>
                <option value="fragrance">Fragrance</option>
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type *
              </label>
              <select
                {...register("type")}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
              >
                <option value="">Select type</option>
                <option value="cleanser">Cleanser</option>
                <option value="serum">Serum</option>
                <option value="moisturizer">Moisturizer</option>
                <option value="sunscreen">Sunscreen</option>
                <option value="toner">Toner</option>
                <option value="mask">Mask</option>
                <option value="makeup">Makeup</option>
                <option value="fragrance">Fragrance</option>
                <option value="haircare">Haircare</option>
                <option value="accessory">Beauty Accessory</option>
              </select>
              {errors.type && (
                <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Collection / Range *
            </label>
            <input
              {...register("collection")}
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
              placeholder="e.g. Hydration Essentials, Daily Glow, Summer Bloom"
            />
            {errors.collection && (
              <p className="mt-1 text-sm text-red-600">{errors.collection.message}</p>
            )}
          </div>

          {/* Stock Status */}
          <div>
            <label className="flex items-center space-x-3">
              <input
                {...register("in_stock")}
                type="checkbox"
                className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 rounded"
              />
              <span className="text-sm font-medium text-gray-700">In Stock</span>
            </label>
          </div>

          {/* Sizes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Available Sizes / Volume *
            </label>
            <div className="space-y-2">
              {sizeFields.map((field, index) => (
                <div key={field.id} className="flex items-center space-x-2">
                  <input
                    {...register(`sizes.${index}`)}
                    type="text"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                    placeholder="e.g. 30ml, 50ml, Travel Size"
                  />
                  <button
                    type="button"
                    onClick={() => removeSize(index)}
                    className="p-2 text-red-600 hover:text-red-800 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addSize}
                className="flex items-center space-x-2 text-[#D4AF37] hover:text-[#B8962E] transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span className="text-sm">Add Volume Option</span>
              </button>
            </div>
            {errors.sizes && (
              <p className="mt-1 text-sm text-red-600">{errors.sizes.message}</p>
            )}
          </div>

          {/* Colors */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Available Shades / Colors *
            </label>
            <div className="space-y-2">
              {colorFields.map((field, index) => (
                <div key={field.id} className="flex items-center space-x-2">
                  <input
                    {...register(`colors.${index}`)}
                    type="text"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                    placeholder="e.g. Rose Nude, Warm Beige"
                  />
                  <button
                    type="button"
                    onClick={() => removeColor(index)}
                    className="p-2 text-red-600 hover:text-red-800 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addColor}
                className="flex items-center space-x-2 text-[#D4AF37] hover:text-[#B8962E] transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span className="text-sm">Add Color</span>
              </button>
            </div>
            {errors.colors && (
              <p className="mt-1 text-sm text-red-600">{errors.colors.message}</p>
            )}
          </div>

          {/* SEO Section */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Search className="h-5 w-5 text-[#D4AF37]" />
                  SEO Settings
                </h3>
                <p className="text-sm text-gray-500">Optimize your product for search engines</p>
              </div>
              <button
                type="button"
                onClick={generateSEO}
                disabled={generatingSEO}
                className="flex items-center space-x-2 px-4 py-2 text-sm bg-[#D4AF37] text-white rounded-lg hover:bg-[#B8962E] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                {generatingSEO ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Generating SEO...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>AI Generate SEO</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4 bg-[#FAF8F5] p-4 rounded-lg border border-[#E8E0D5]">
              {/* Meta Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meta Title <span className="text-gray-400 text-xs">(50-60 characters recommended)</span>
                </label>
                <input
                  {...register("meta_title")}
                  type="text"
                  maxLength={70}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                  placeholder="SEO optimized title for search engines"
                />
              </div>

              {/* Meta Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meta Description <span className="text-gray-400 text-xs">(150-160 characters recommended)</span>
                </label>
                <textarea
                  {...register("meta_description")}
                  rows={2}
                  maxLength={200}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                  placeholder="Brief description for search engine results"
                />
              </div>

              {/* Meta Keywords */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meta Keywords <span className="text-gray-400 text-xs">(comma separated)</span>
                </label>
                <input
                  {...register("meta_keywords")}
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                  placeholder="keyword1, keyword2, keyword3"
                />
              </div>

              {/* Open Graph Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Social Share Title (OG Title)
                </label>
                <input
                  {...register("og_title")}
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                  placeholder="Title for social media sharing"
                />
              </div>

              {/* Open Graph Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Social Share Description (OG Description)
                </label>
                <textarea
                  {...register("og_description")}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                  placeholder="Description for social media sharing"
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <Link
              href="/admin"
              className="px-6 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-[#D4AF37] text-white rounded-lg hover:bg-[#B8962E] focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Creating..." : "Create Product"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
