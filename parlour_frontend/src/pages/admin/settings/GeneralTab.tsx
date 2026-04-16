import { useForm } from "react-hook-form";
import { FormInput, FormSelect, FormTextArea } from "../../../components/form/Input";
import { FormLabel } from "../../../components/form/Label";
import { SaveButton } from "../../../components/ui/Button";
import { FormTitle } from "../../../components/ui/Heading";
import { FaShop } from "react-icons/fa6";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { toast } from "sonner";
import axiosInstance from "../../../config/axios.config";
import { useEffect } from "react";
import { useAuth } from "../../../hooks/useAuth";

export const GeneralSettingDTO = z.object({
    businessName: z
        .string()
        .min(2, "Business name must be at least 2 characters")
        .max(100, "Business name is too long"),

    businessCategory: z
        .string()
        .min(2, "Business category is required")
        .max(50),

    businessDescription: z
        .string()
        .max(500)
        .optional()
        .nullable(),

    email: z
        .string()
        .email("Invalid email address"),

    phone: z
        .string()
        .min(10)
        .max(10)
        .regex(/^[0-9+]+$/, "Phone must contain only numbers")
        .optional()
        .nullable(),
})

type GeneralTabProps = {
    tabData?: {
        id: string,
        category: string,
        key: string,
        value: GeneralSettingType,
        description: string | null,
        status: "active" | "inactive",
        createdAt: string,
        updatedAt: string,
        deletedAt: string | null,
    }
}

export type GeneralSettingType = z.infer<typeof GeneralSettingDTO>

export default function GeneralTab({ tabData }: GeneralTabProps) {
    const { authToken } = useAuth()
    const { control, reset, handleSubmit, formState: { isSubmitting, errors } } = useForm<GeneralSettingType>({
        defaultValues: {
            businessName: "",
            businessCategory: "",
            businessDescription: "",
            email: "",
            phone: ""
        },
        resolver: zodResolver(GeneralSettingDTO)
    })

    const submitHandler = async (data: GeneralSettingType) => {
        try {

            const payload = {
                category: "general",
                key: "Basic Identity",
                value: data,
            }
            await axiosInstance.patch("/settings/update", payload, {
                headers: {
                    Authorization: "Bearer " + authToken
                }
            })
            // console.log(setting)
        } catch (exception: any) {
            // console.log(exception)
            toast.error(exception?.message || "Something went wrong")
        }
    }

    useEffect(() => {
        if (tabData?.value) {
            reset(tabData.value)
        }
    }, [tabData])
    return (
        <div className="space-y-8">
            {/* Basic Identity Card */}
            <section className="bg-surface-container-lowest rounded-xl p-10">
                <form onSubmit={handleSubmit(submitHandler)} method="POST" className="space-y-6">
                    <FormTitle
                        title="Basic Identity"
                        className="flex flex-row-reverse justify-end items-center gap-3"
                    >
                        <FaShop className="text-xl text-secondary" />
                    </FormTitle>
                    <div className="grid grid-cols-2 gap-6">
                        {/* name  */}
                        <div className="space-y-2">
                            <FormLabel label="Parlour Name" />

                            <FormInput
                                control={control}
                                name="businessName"
                                placeholder="The Editorial Sanctuary"
                                className="pl-6!"
                                errMsg={errors?.businessName?.message}
                            />
                        </div>

                        {/* select  */}
                        <div className="space-y-2">
                            <FormLabel label="Business Category" />

                            <FormSelect
                                control={control}
                                name="businessCategory"
                                errMsg={errors?.businessCategory?.message}
                            >
                                <option value="Luxury Skin &amp; Hair">Luxury Skin &amp; Hair</option>
                                <option value="Wellness &amp; Spa">Wellness &amp; Spa</option>
                                <option value="Medical Aesthetics">Medical Aesthetics</option>

                            </FormSelect>
                        </div>
                    </div>

                    {/* description  */}
                    <div className="space-y-2">
                        <FormLabel label="Site Meta Description" />

                        <FormTextArea
                            control={control}
                            name="businessDescription"
                            placeholder="Our beauty parlour provides bespoke beauty treatments in a serene, luxury environment. We curate the finest products for our discerning clientele."
                            className="pl-6!"
                            errMsg={errors?.businessDescription?.message}
                        />
                    </div>

                    {/* email & phone  */}
                    <div className="grid grid-cols-2 gap-6">
                        {/* email  */}
                        <div className="space-y-2">
                            <FormLabel label="Contact Email" />

                            <FormInput
                                control={control}
                                name="email"
                                placeholder="info@beautyparlour.com"
                                className="pl-6!"
                                type="email"
                                errMsg={errors?.email?.message}
                            />
                        </div>

                        {/* phone  */}
                        <div className="space-y-2">
                            <FormLabel label="Contact Phone" />

                            <div className="relative flex flex-col gap-2">
                                <span className="inline-flex h-14 left-0 items-center px-4 rounded-l-md bg-surface-container-high text-on-surface-variant text-sm absolute">+977-</span>
                                <FormInput
                                    control={control}
                                    name="phone"
                                    placeholder="98XXXXXXXX"
                                    className="pl-20!  w-full rounded-l-none"
                                    type="tel"
                                    errMsg={errors?.phone?.message}
                                />
                            </div>
                        </div>
                    </div>

                    {/* url  */}
                    {/* <div className="space-y-2">
                        <FormLabel label="Website URL" />

                        <div className="flex">
                            <span className="inline-flex items-center px-4 rounded-l-md bg-surface-container-high text-on-surface-variant text-sm">https://</span>
                            <FormInput
                                control={control}
                                name="website-url"
                                placeholder="www.beautyparlour.com"
                                className="pl-6! rounded-l-none"
                            />

                        </div>
                    </div> */}

                    {/* CTA Button */}
                    <div className="flex justify-end">
                        <SaveButton disabled={isSubmitting} />
                    </div>

                </form>
            </section>
        </div>
    )
}