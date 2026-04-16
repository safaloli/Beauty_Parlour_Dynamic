import { useForm } from "react-hook-form"
import { Heading, SubHeading } from "../../../components/ui/Heading"
import { MdColorize, MdOutlineBrush, MdOutlineColorLens, MdOutlineFileUpload } from "react-icons/md"
import { FormLabel } from "../../../components/form/Label"
import { FormActionButton, SaveButton } from "../../../components/ui/Button"
import { FormSelect, FormSwitch } from "../../../components/form/Input"
import { toast } from "sonner"
import { useEffect, useRef } from "react"


type AppearanceFormType = {
    primaryColor: string
    secondaryColor: string
    fontStyle: string
    darkMode: boolean
}

type AppearanceTabProps = {
    tabData?: {
        value: AppearanceFormType
    }
}

export default function AppearanceTab({ tabData }: AppearanceTabProps) {
    const { control, handleSubmit, watch, setValue, reset, formState: { isSubmitting, errors, isDirty } } = useForm<AppearanceFormType>({
        defaultValues: {
            primaryColor: "#564240",
            secondaryColor: "#6F5957",
            fontStyle: "Inter & Roboto (Modern Utility)",
            darkMode: false
        }
    })

    const primaryColor = watch("primaryColor")
    const secondaryColor = watch("secondaryColor")

    const primaryColorRef = useRef<HTMLInputElement | null>(null)
    const secondaryColorRef = useRef<HTMLInputElement | null>(null)

    const submitHandler = (data: AppearanceFormType) => {
        try {
            console.log("Appearance", data)
            toast.success("Success")
        } catch (exception: any) {
            console.error(exception)
            toast.error(exception?.message)
        }
    }

    useEffect(() => {
        if (tabData?.value) {
            reset(tabData.value)
        }
    }, [tabData, reset])

    return (
        <div className="grid grid-cols-12 gap-8 items-start">

            {/* Left Column: Assets (Logo & Favicon) */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">

                {/* Logo Upload Card */}
                <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[rgba(86,66,64,0.04)_0px_12px_48px] border border-outline-variant/15">

                    <div className="flex items-center justify-between mb-6">
                        <Heading title="Brand Logo" />
                        <MdOutlineBrush className="text-2xl text-on-surface/40" />
                    </div>

                    <div className="flex flex-col items-center gap-6">
                        <div className="w-full h-40 bg-surface-container-low rounded-lg flex items-center justify-center overflow-hidden border-2 border-dashed border-outline-variant/30 group hover:border-secondary transition-colors duration-300">
                            <img alt="Logo Preview" className="max-h-24 opacity-80 group-hover:opacity-100 transition-opacity" data-alt="minimalist organic brand logo preview on soft textured paper background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpNWK9LUZRyUPj3NLyaxRnFtRmX1exhvQK3ShsfzoCOA5PpKHK_KIVxQjOnlnMOkpr0ZjfJh1kfZ6EXilz2ocfkLmSsE548yuRuyyeP9JPIbVT4lEh_zkJVFgXt0KJwpHOe9-a80mKsJWNGocwnMQlhV1IcrSlWZ6aMmcfs01li-spK0usE4E4xt7fcpW2abeARfV1CzbO02SCCDQ-ha2JN8dgdIadMptTA96bDtSn98NXDeTGj5ZjyBgwJRgnPvBiXAVlECZCNAM" />
                        </div>
                        <div className="w-full grid grid-cols-2 gap-4">
                            <FormActionButton
                                title="Select Logo"
                                className="text-sm flex flex-row-reverse"
                            >
                                <MdOutlineFileUpload className="text-2xl" />
                            </FormActionButton>

                            <FormActionButton
                                title="Remove"
                                className="text-sm bg-on-primary! text-primary!"
                            />
                        </div>
                        <p className="text-xs text-on-surface-variant font-label text-center">Recommended: 400x200px PNG or SVG with transparency.</p>
                    </div>
                </section>

                {/* Favicon Upload Card */}
                <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[rgba(86,66,64,0.04)_0px_12px_48px] border border-outline-variant/15">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-primary font-headline">Browser Icon</h2>
                        <span className="material-symbols-outlined text-secondary/40" data-icon="language">language</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-surface-container-low rounded-lg flex items-center justify-center flex-shrink-0">
                            <img alt="Favicon Preview" className="w-10 h-10 opacity-90" data-alt="small circular organic floral icon favicon design" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiiPe2I_HTXjx9uD7MZgGWkT3Xb6_psKB26nE3k49Cl0eFX54RBdgx2nbPdHPNBUUjWZWIlhy2H5geAkElrRjOf2j3Bd8swgvMnKgc5gv-w6og32BJgL9ckJCGvztPOq_EKPuHy6aCVwcnsVPanCbyz-3zC6a8rqdW_vxUNn5MQAd1vTYXk2hXscWWRbKnF9nPFq5HW_SW0C8Nx9JUhrDfxYj--LayXkujtTbBxabbHYDoHH3MfHZFYuePIB9mtjQd6AqrVYoYkuo" />
                        </div>
                        <div className="flex-grow">
                            <p className="text-sm font-label text-on-surface-variant mb-4 leading-relaxed">Your favicon will appear in browser tabs and bookmarks.</p>
                            <button className="bg-secondary-container text-on-secondary-container rounded-full py-2 px-6 font-label font-semibold text-xs hover:opacity-90 transition-all active:scale-95">
                                Upload Favicon
                            </button>
                        </div>
                    </div>
                </section>
            </div>

            {/* Right Column: Theme Customization */}
            <div className="col-span-12 lg:col-span-7">
                <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[rgba(86,66,64,0.04)_0px_12px_48px] border border-outline-variant/15 h-full">

                    {/* Form Title */}
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex flex-col">
                            <Heading title="Theme Customization" />
                            <SubHeading title="Define the core aesthetic of your sanctuary dashboard." />
                        </div>
                        <MdOutlineColorLens className="text-on-surface-variant/40 text-3xl" />
                    </div>

                    <form onSubmit={handleSubmit(submitHandler)}>
                        {/* Color Palette */}
                        <div className="grid grid-cols-2 gap-8">
                            {/* primary color  */}
                            <div className="space-y-4 flex flex-col">
                                <FormLabel label="Primary Color" />
                                <div className="flex items-center justify-between gap-2 p-3 bg-surface-container-low rounded-lg relative">
                                    <div className="w-10 h-10 rounded-lg shadow-inner" style={{ background: primaryColor }}></div>

                                    <input
                                        className="w-15 bg-transparent border-none outline-none focus:ring-0 font-label text-sm text-on-surface-variant font-medium grow"
                                        type="text"
                                        value={primaryColor}
                                        onChange={(e) => setValue("primaryColor", e.target.value)}
                                    />

                                    <input
                                        type="color"
                                        ref={primaryColorRef}
                                        value={primaryColor}
                                        onChange={(e) => setValue("primaryColor", e.target.value)}
                                        className="opacity-0 w-0 absolute bottom-0"
                                    />
                                    <MdColorize
                                        className="text-on-surface-variant text-2xl cursor-pointer"
                                        onClick={() => primaryColorRef.current?.click()}
                                    />

                                </div>
                            </div>
                            {/* secondary color  */}
                            <div className="space-y-4">
                                <FormLabel label="Secondary Color" />
                                <div className="flex items-center justify-between gap-2 p-3 bg-surface-container-low rounded-lg relative">
                                    <div className="w-10 h-10 rounded-lg shadow-inner" style={{ background: secondaryColor }}></div>
                                    {/* text input  */}
                                    <input
                                        type="text"
                                        value={secondaryColor}
                                        onChange={(e) => setValue("secondaryColor", e.target.value)}
                                        className="w-15 bg-transparent border-none focus:ring-0 font-label text-sm text-on-surface-variant font-medium grow"
                                    />
                                    {/* color input hidden  */}
                                    <input
                                        type="color"
                                        ref={secondaryColorRef}
                                        value={secondaryColor}
                                        onChange={(e) => setValue("secondaryColor", e.target.value)}
                                        className="absolute w-0 opacity-0 bottom-0"
                                    />
                                    <MdColorize
                                        className="text-on-surface-variant text-2xl cursor-pointer"
                                        onClick={() => secondaryColorRef.current?.click()}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Typography & Dark Mode Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-outline-variant/10 pt-12">
                            {/* Font Selection */}
                            <div className="space-y-4">
                                <FormLabel label="Font Style" />

                                <FormSelect
                                    control={control}
                                    name="fontStyle"
                                >
                                    <option value="Manrope &amp; Plus Jakarta (Editorial)">Manrope &amp; Plus Jakarta (Editorial)</option>
                                    <option value="Playfair Display &amp; Montserrat (classNameical)">Playfair Display &amp; Montserrat (classNameical)</option>
                                    <option value="Inter &amp; Roboto (Modern Utility)">Inter &amp; Roboto (Modern Utility)</option>
                                </FormSelect>
                            </div>

                            {/* Dark Mode Toggle */}
                            <div className="space-y-4">
                                <FormLabel label="Interface Mode" />
                                <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
                                    <div className="flex items-center gap-3">
                                        {/* <span className="material-symbols-outlined text-on-surface-variant" data-icon="dark_mode">dark_mode</span> */}
                                        <span className="text-sm font-medium font-label">Enable Dark Mode</span>
                                    </div>
                                    <FormSwitch
                                        control={control}
                                        name="darkMode"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="mt-12 pt-8 border-t border-outline-variant/10 grid grid-cols-2 gap-4">
                            <FormActionButton
                                type="button"
                                title="Reset"
                                className="text-primary! bg-on-primary!"
                                onClick={() => {
                                    if (tabData?.value) {
                                        reset(tabData.value)
                                    }
                                }}
                            />
                            <SaveButton disabled={isSubmitting || !isDirty} />
                        </div>
                    </form>
                </section>
            </div>
        </div>
    )
}