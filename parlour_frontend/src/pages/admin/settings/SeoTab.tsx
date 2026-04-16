import { FormTitle } from "../../../components/ui/Heading";

import { FaEarthAsia } from "react-icons/fa6"
import { FormLabel } from "../../../components/form/Label";
import { FormInput, FormTextArea } from "../../../components/form/Input";
import { useForm } from "react-hook-form";
import { FaChartPie } from "react-icons/fa";
import { SaveButton } from "../../../components/ui/Button";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useAuth } from "../../../hooks/useAuth";
import axiosInstance from "../../../config/axios.config";
import { toast } from "sonner";

export const SeoDTO = z.object({
    metaTitle: z
        .string()
        .min(10, "Meta title must be at least 10 characters")
        .max(60, "Meta title must not exceed 60 characters"),

    metaDescription: z
        .string()
        .min(50, "Meta description must be at least 50 characters")
        .max(160, "Meta description must not exceed 160 characters"),

    keywords: z.array(z.string()).optional(),

    googleAnalyticsId: z
        .string()
        .optional()
        .refine((val) => !val || /^G-[A-Z0-9]{10}$/.test(val), {
            message: "Invalid Google Analytics ID (e.g. G-XXXXXXXXXX)"
        }),

    facebookPixelId: z
        .string()
        .optional()
        .refine((val) => !val || /^[0-9]{10,20}$/.test(val), {
            message: "Invalid Facebook Pixel ID"
        }),
})

export type SeoFormType = z.infer<typeof SeoDTO>

type SeoTabProps = {
    tabData?: {
        id: string,
        category: string,
        key: string,
        value: SeoFormType,
        description: string | null,
        status: "active" | "inactive",
        createdAt: string,
        updatedAt: string,
        deletedAt: string | null,
    }
}


export default function SeoTab({ tabData }: SeoTabProps) {

    const { handleSubmit, watch, setValue, reset, control, formState: { isSubmitting, errors } } = useForm<SeoFormType>({
        defaultValues: {
            metaTitle: "",
            metaDescription: "",
            keywords: [],
            googleAnalyticsId: "",
            facebookPixelId: ""
        },
        resolver: zodResolver(SeoDTO)
    })

    const { authToken } = useAuth()

    const metaTitle = watch("metaTitle")
    const metaDescription = watch("metaDescription")

    const [keywordInput, setKeywordInput] = useState("")
    const keywords = watch("keywords") || []

    const addKeyword = () => {
        const value = keywordInput.trim()
        if (!value) return

        if (keywords.includes(value)) {
            setKeywordInput("")
            return
        }

        setValue("keywords", [...keywords, value])
        setKeywordInput("")
        console.log(keywordInput)
    }

    const submitHandler = async (data: SeoFormType) => {
        try {
            const payload = {
                category: "seo",
                key: "SEO setting",
                value: data
            }

            await axiosInstance.patch("/settings/update", payload, {
                headers: {
                    Authorization: "Bearer " + authToken
                }
            })

            toast.success("SEO settings updated")
            console.log("data", data)
        } catch (exception: any) {
            toast.error(exception.message)
            console.error(exception)
        }
    }

    useEffect(() => {
        if (tabData?.value) {
            reset(tabData.value)
        }
    }, [tabData, reset])

    return (
        <div className="grid grid-cols-12 gap-8 items-start">
            {/* Left Side: Form Fields (8 Columns) */}
            <div className="col-span-12 lg:col-span-8 space-y-6">

                <form
                    onSubmit={handleSubmit(submitHandler)}
                    className="bg-surface-container-lowest rounded-xl p-8 shadow-[rgba(86,66,64,0.04)_0px_12px_32px]"
                >

                    {/* meta Presence */}
                    <div>
                        <FormTitle
                            title="Meta Presence"
                            className="flex flex-row-reverse gap-2 items-center justify-end"
                        >
                            <FaEarthAsia className="text-secondary text-xl" />
                        </FormTitle>

                        <div className="space-y-6">

                            {/* Meta Title */}
                            <div className="space-y-2">
                                <FormLabel label="Meta Title" />
                                <FormInput
                                    name="metaTitle"
                                    control={control}
                                    errMsg={errors?.metaTitle?.message} placeholder="New Jashmine Beauty Parlour | Luxury Beauty & Wellness"
                                />
                                <div className="flex justify-between items-center px-1">
                                    <p className="text-[11px] text-on-surface-variant opacity-60 italic">Optimal length: 10-60 characters</p>
                                    <span className="text-[11px] font-bold text-secondary">{metaTitle.length || 0} / 60</span>
                                </div>
                            </div>

                            {/* Meta Description */}
                            <div className="space-y-2">
                                <FormLabel label="Meta Description" />
                                <FormTextArea
                                    name="metaDescription"
                                    control={control}
                                    errMsg={errors?.metaDescription?.message}
                                    placeholder="Experience the pinnacle of curated beauty at The Editorial Sanctuary.."
                                />
                                <div className="flex justify-between items-center px-1">
                                    <p className="text-[11px] text-on-surface-variant opacity-60 italic">Recommended: 50-160 characters</p>
                                    <span className="text-[11px] font-bold text-secondary">{metaDescription.length || 0} / 160</span>
                                </div>
                            </div>

                            {/* Keywords */}
                            <div className="space-y-2">
                                <FormLabel label="Focus Keywords" />
                                <div className="w-full bg-surface-container-highest border-none rounded-lg p-3 flex flex-wrap gap-2 min-h-14">

                                    {keywords.map((kw, i) => (
                                        <span key={i} className="bg-primary text-white text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                                            {kw}
                                            <span
                                                className="cursor-pointer text-xs"
                                                onClick={() => {
                                                    const updated = keywords.filter((_, idx) => idx !== i)
                                                    setValue("keywords", updated)
                                                }}
                                            >
                                                ✕
                                            </span>
                                        </span>
                                    ))}

                                    <input
                                        className="bg-transparent outline-none text-sm flex-1 min-w-30"
                                        placeholder="Add keyword..."
                                        value={keywordInput}
                                        onChange={(e) => setKeywordInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault()
                                                addKeyword()
                                            }
                                        }}
                                    />
                                    {/* ADD BUTTON */}
                                    <button
                                        type="button"
                                        onClick={addKeyword}
                                        className="px-3 py-1 text-xs bg-secondary text-white rounded-full hover:opacity-90"
                                    >
                                        Add
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* tracking and Analytics */}
                    <br /><br />
                    <div>
                        <FormTitle
                            className="flex flex-row-reverse gap-2 justify-end items-center"
                            title="Tracking &amp; Analytics"
                        >
                            <FaChartPie className="text-secondary text-xl" />
                        </FormTitle>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* google analytics  */}
                            <div className="space-y-2">
                                <FormLabel label="Google Analytics ID" />
                                <FormInput
                                    name="googleAnalyticsId"
                                    control={control}
                                    placeholder="G-XXXXXXXXXX"
                                    errMsg={errors?.googleAnalyticsId?.message}
                                />
                            </div>

                            {/* facebook pixel id  */}
                            <div className="space-y-2">
                                <FormLabel label="Facebook Pixel ID" />
                                <FormInput
                                    name="facebookPixelId"
                                    control={control}
                                    errMsg={errors?.facebookPixelId?.message}
                                    placeholder="123456789012345"
                                />
                            </div>
                        </div>
                    </div>

                    {/* cta  */}
                    <div className="flex justify-end pt-8">
                        <SaveButton disabled={isSubmitting} />
                    </div>
                </form>

            </div>

            {/* Right Side: SEO Health (4 Columns) */}
            <div className="col-span-12 lg:col-span-4 space-y-8">
                {/* Preview Card */}
                <div className="bg-surface-container-low rounded-xl p-8">
                    <h3 className="font-label font-bold text-xs uppercase tracking-widest text-on-surface-variant opacity-60 mb-4">Search Engine Preview</h3>
                    <div className="bg-white rounded-lg p-5 shadow-sm border border-black/5">
                        <h4 className="text-blue-700 font-headline font-medium text-lg mb-1 leading-tight">The Editorial Sanctuary | Luxury Beauty &amp; Wellness</h4>
                        <p className="text-green-800 text-[12px] mb-2">https://editorial-sanctuary.com</p>
                        <p className="text-on-surface-variant text-sm font-label leading-relaxed line-clamp-2">
                            Experience the pinnacle of curated beauty at The Editorial Sanctuary. Bespoke treatments designed for the modern connoisseur...
                        </p>
                    </div>
                </div>

                {/* SEO Health Card */}
                <div className="bg-[#FFFFFF] rounded-xl p-8 shadow-[rgba(86,66,64,0.06)_0px_12px_48px] text-center border border-[#E4E2E1]/15">
                    <h3 className="font-headline font-bold text-lg text-primary mb-8">SEO Health Score</h3>
                    <div className="relative w-40 h-40 mx-auto mb-6">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="80" cy="80" fill="transparent" r="70" stroke="#F5F3F2" strokeWidth="12"></circle>
                            <circle cx="80" cy="80" fill="transparent" r="70" stroke="#6F5957" strokeDasharray="440" strokeDashoffset="66" strokeLinecap="round" strokeWidth="12"></circle>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-headline font-black text-primary">85</span>
                            <span className="text-[10px] font-label font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Excellent</span>
                        </div>
                    </div>
                    <div className="space-y-4 text-left mt-8">
                        <div className="p-4 bg-surface-container-low rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-secondary">verified</span>
                                <span className="font-label text-sm font-semibold text-on-surface-variant">Google Visibility</span>
                            </div>
                            <span className="text-[10px] font-bold text-[#2E7D32] bg-[#E8F5E9] px-2 py-1 rounded">ACTIVE</span>
                        </div>
                        <div className="p-4 bg-surface-container-low rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-secondary">travel_explore</span>
                                <span className="font-label text-sm font-semibold text-on-surface-variant">Indexing Status</span>
                            </div>
                            <span className="text-[10px] font-bold text-[#2E7D32] bg-[#E8F5E9] px-2 py-1 rounded">INDEXED</span>
                        </div>
                        <div className="p-4 bg-surface-container-low rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-secondary">link</span>
                                <span className="font-label text-sm font-semibold text-on-surface-variant">Backlinks</span>
                            </div>
                            <span className="font-label font-bold text-sm text-primary">1.2k</span>
                        </div>
                    </div>
                    <button className="w-full mt-6 py-3 border border-secondary/20 rounded-full font-label text-sm font-bold text-secondary hover:bg-secondary/5 transition-all">
                        Run Full Audit
                    </button>
                </div>


            </div>
        </div>
    )
}