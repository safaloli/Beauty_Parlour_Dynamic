import { useFieldArray, useForm } from "react-hook-form"
import { FormLabel } from "../../../components/form/Label"
import { FormCheckBox, FormInput, FormSelect } from "../../../components/form/Input"
import { SaveButton } from "../../../components/ui/Button"
import { FaCircleCheck } from "react-icons/fa6"
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { MdDeleteOutline } from "react-icons/md";
import { useAuth } from "../../../hooks/useAuth"
import axiosInstance from "../../../config/axios.config"
import { toast } from "sonner"

import { useMapEvents, MapContainer, TileLayer, Marker } from "react-leaflet"
import type { LeafletMouseEvent } from "leaflet"


export const OpeningHourDTO = z.object({
    day: z.string().min(3, "Day is required"),
    open: z.string().optional(),
    close: z.string().optional(),
    isClosed: z.boolean()
}).refine((data) => {
    if (data.isClosed) return true
    return data.open && data.close
}, {
    message: "Open and Close time required when not closed",
    path: ["open"]
})

export const LocationSettingDTO = z.object({
    streetAddress: z.string().optional().or(z.literal("")),
    city: z.string().optional().or(z.literal("")),
    postalCode: z.string().optional().or(z.literal("")),
    state: z.string().optional().or(z.literal("")),
    country: z.string().optional().or(z.literal("")),
    timezone: z.string().min(1, "Timezone is required"),
    mapUrl: z.string().url("Invalid Map URL").optional().or(z.literal("")),
    coordinates: z.object({
        lat: z.number(),
        lng: z.number()
    }),
    openingHours: z.array(OpeningHourDTO)
})


type LocationTabProps = {
    tabData?: {
        id: string,
        category: string,
        key: string,
        value: LocationFormType,
        description: string | null,
        status: "active" | "inactive",
        createdAt: string,
        updatedAt: string,
        deletedAt: string | null,
    }
}

export type LocationFormType = z.infer<typeof LocationSettingDTO>

export type OpeningHour = {
    day: string
    open: string
    close: string
    isClosed: boolean
}



export default function LocationTab({ tabData }: LocationTabProps) {
    const {
        control,
        watch,
        setValue,
        reset,
        handleSubmit,
        formState: { isSubmitting, errors }
    } = useForm<LocationFormType>({
        defaultValues: {
            streetAddress: "",
            city: "",
            postalCode: "",
            state: "",
            country: "",
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            mapUrl: "",
            coordinates: {
                lat: 27.7172,
                lng: 85.3240
            },
            openingHours: [
                { day: "Monday", open: "09:00", close: "18:00", isClosed: false },
                { day: "Tuesday", open: "09:00", close: "18:00", isClosed: false },
                { day: "Wednesday", open: "09:00", close: "18:00", isClosed: false },
                { day: "Thursday", open: "09:00", close: "18:00", isClosed: false },
                { day: "Friday", open: "09:00", close: "18:00", isClosed: false },
                { day: "Saturday", open: "10:00", close: "16:00", isClosed: false },
                { day: "Sunday", open: "", close: "", isClosed: true }
            ]
        },
        resolver: zodResolver(LocationSettingDTO)
    })

    const { fields, append, remove, move } = useFieldArray({
        control,
        name: "openingHours"
    })

    const mapUrl = watch("mapUrl")
    const coordinates = watch("coordinates")


    const { authToken } = useAuth()

    const submitHandler = async (data: LocationFormType) => {
        try {
            const payload = {
                category: "location",
                key: "Location Info",
                value: data,
            }
            const setting: any = await axiosInstance.patch("/settings/update", payload, {
                headers: {
                    Authorization: "Bearer " + authToken
                }
            })
            toast.success(setting.message)
        } catch (exception: any) {
            console.error("error", exception)
            toast.error(exception?.message || "Something went wrong")
        }
    }

    const MapClickHandler = ({ onPick }: { onPick: (lat: number, lng: number) => void }) => {
        useMapEvents({
            click(e: LeafletMouseEvent) {
                onPick(e.latlng.lat, e.latlng.lng)
            }
        })
        return null
    }



    useEffect(() => {
        if (tabData?.value) {
            reset(tabData.value)
        }
    }, [tabData, reset])

    return (
        <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 bg-surface-container-lowest rounded-xl p-8 lg:p-12 shadow-[rgba(86,66,64,0.06)_0px_12px_48px] overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div className="space-y-8">

                        {/* map verified icon  */}
                        <div className="flex items-center gap-4 p-4 bg-green-200/10 rounded-lg border border-tertiary/10">
                            <FaCircleCheck className="text-green-700 text-xl" />
                            <div>
                                <h4 className="font-bold text-sm text-on-tertiary-fixed">Google Maps Verified</h4>
                                <p className="text-xs text-on-tertiary-fixed-variant">Your studio is correctly indexed and visible to public.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit(submitHandler)}>
                            <div className="grid grid-cols-2 gap-6">

                                {/* street address  */}
                                <div className="col-span-2 space-y-2">
                                    <FormLabel label="Street Address" />

                                    <FormInput
                                        control={control}
                                        name="streetAddress"
                                        placeholder="Kathmandu-32, Shantinagar"
                                        className="pl"
                                    />
                                </div>

                                {/* city  */}
                                <div className="space-y-2">
                                    <FormLabel label="City" />
                                    <FormInput
                                        control={control}
                                        name="city"
                                        placeholder="Kathmandu"
                                    />
                                </div>

                                {/* postal code  */}
                                <div className="space-y-2">
                                    <FormLabel label="Postal Code" />
                                    <FormInput
                                        control={control}
                                        name="postalCode"
                                        placeholder="75008"
                                    />
                                </div>

                                {/* province/state  */}
                                <div className="space-y-2">
                                    <FormLabel label="Province / State" />
                                    <FormInput
                                        name="state"
                                        control={control}
                                        placeholder="Bagmati"
                                    />
                                </div>

                                {/* country  */}
                                <div className="space-y-2">
                                    <FormLabel label="Country" />
                                    <FormInput
                                        name="country"
                                        control={control}
                                        placeholder="Nepal"
                                    />
                                </div>

                                {/* TIMEZONE */}
                                <div className="space-y-2">
                                    <FormLabel label="Timezone" />
                                    <FormSelect name="timezone" control={control} >
                                        {Intl.supportedValuesOf("timeZone").map(tz => (
                                            <option key={tz} value={tz}>{tz}</option>
                                        ))}
                                    </FormSelect>
                                </div>

                                {/* map url  */}
                                <div className="space-y-2">
                                    <FormLabel label="Google Maps Embed URL" />
                                    <FormInput
                                        control={control}
                                        name="mapUrl"
                                        placeholder="https://www.google.com/maps/embed?..."
                                    />
                                </div>

                                {/* OPENING HOURS */}
                                <div className="space-y-4 col-span-2 relative">
                                    <div className="flex justify-between items-center">
                                        <FormLabel label="Opening Hours" />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                append({
                                                    day: "New Day",
                                                    open: "09:00",
                                                    close: "18:00",
                                                    isClosed: false
                                                })
                                            }
                                            className="text-sm text-blue-600"
                                        >
                                            + Add Day
                                        </button>
                                    </div>

                                    {fields.map((field, index) => {
                                        const isClosed = watch(`openingHours.${index}.isClosed`)

                                        return (
                                            <div key={field.id} className="flex w-full gap-2 items-center">

                                                <FormInput
                                                    control={control}
                                                    name={`openingHours.${index}.day`}
                                                    className="w-30!"
                                                    placeholder="Day"
                                                    disabled={isClosed}
                                                />

                                                <FormInput
                                                    control={control}
                                                    name={`openingHours.${index}.open`}
                                                    type="time"
                                                    className="w-38!"
                                                    placeholder="Time"
                                                    disabled={isClosed}
                                                />

                                                <FormInput
                                                    control={control}
                                                    name={`openingHours.${index}.close`}
                                                    type="time"
                                                    className="w-38!"
                                                    disabled={isClosed}
                                                />

                                                <label className="flex items-center gap-2 text-sm pl-4">
                                                    <FormCheckBox
                                                        name={`openingHours.${index}.isClosed`}
                                                        control={control}
                                                        checked={isClosed}
                                                    />
                                                    Closed
                                                </label>

                                                <button
                                                    type="button"
                                                    onClick={() => remove(index)}
                                                    className="text-red-500 text-sm w-10 pl-2"
                                                >
                                                    <MdDeleteOutline className="text-xl" />

                                                </button>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* cta  */}
                            <div className="pt-6 flex gap-4 justify-end">
                                <SaveButton disabled={isSubmitting} />
                            </div>
                        </form>
                    </div>

                    {/*Map Side */}
                    <div className="mt-6 rounded-xl overflow-hidden shadow-xl h-100">
                        <MapContainer
                            center={[coordinates.lat, coordinates.lng]}
                            zoom={13}
                            style={{ height: "100%", width: "100%" }}
                        >
                            <TileLayer
                                attribution='&copy; OpenStreetMap contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />

                            <MapClickHandler
                                onPick={(lat, lng) => {
                                    setValue("coordinates", { lat, lng }, { shouldDirty: true })

                                    setValue(
                                        "mapUrl",
                                        `https://www.google.com/maps?q=${lat},${lng}&output=embed`,
                                        { shouldDirty: true }
                                    )
                                }}
                            />

                            <Marker
                                position={[coordinates.lat, coordinates.lng]}
                                draggable={true}
                                eventHandlers={{
                                    dragend: (e) => {
                                        const marker = e.target
                                        const pos = marker.getLatLng()

                                        setValue("coordinates", {
                                            lat: pos.lat,
                                            lng: pos.lng
                                        }, { shouldDirty: true })

                                        setValue(
                                            "mapUrl",
                                            `https://www.google.com/maps?q=${pos.lat},${pos.lng}&output=embed`,
                                            { shouldDirty: true }
                                        )
                                    }
                                }}
                            />
                        </MapContainer>
                    </div>
                </div>
            </div >



        </div >
    )
}