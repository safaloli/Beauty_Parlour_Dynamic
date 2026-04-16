import { useForm } from "react-hook-form"
import { SaveButton } from "../../../components/ui/Button"
import { FaHistory } from "react-icons/fa"
import { MdEditNote, MdOutlineEventBusy, MdSettings } from "react-icons/md"
import { FormSwitch, FormTextArea } from "../../../components/form/Input"
import { FormTitle } from "../../../components/ui/Heading"
import { FormLabel } from "../../../components/form/Label"

export default function MaintenanceTab() {
    const { handleSubmit, control, formState: { isSubmitting, errors } } = useForm()

    const submitHandler = async () => {
        try {

        } catch (exception) {
            console.log(exception)
        }
    }
    return (<>
        <div className="">
            <div className="bg-surface-container-lowest rounded-xl p-10 shadow-[rgba(86,66,64,0.06)_0px_12px_48px] border border-outline-variant/15 relative">
                <div className="space-y-8">

                    {/* Toggle: Maintenance Mode */}
                    <div className="flex items-start justify-between gap-6">
                        <div className="max-w-md">

                            <div className="flex items-center gap-2">
                                <MdSettings className="text-xl text-on-surface-variant" />
                                <FormLabel
                                    label="Service Maintenance Mode"
                                    className="text-lg! text-on-surface-variant! font-medium ml-0!"
                                />
                            </div>

                            <p className="text-muted text-sm font-label">Activate a global maintenance screen across your entire online presence. Existing clients can still login if they have active sessions.</p>
                        </div>

                        <FormSwitch
                            control={control}
                            name="maintenance-mode"
                        />

                    </div>

                    {/* Toggle: Booking Disable */}
                    <div className="flex items-start justify-between gap-6">
                        <div className="max-w-md">
                            <div className="flex items-center gap-2">
                                <MdOutlineEventBusy className="text-xl text-on-surface-variant" />
                                <FormLabel
                                    label="Disable Direct Booking"
                                    className="text-lg! text-on-surface-variant! font-medium ml-0!"
                                />
                            </div>
                            <p className="text-muted text-sm font-label">Keep your site live but disable the ability for clients to schedule new appointments. Useful for managing waitlists or peak demand.</p>
                        </div>
                        <FormSwitch
                            control={control}
                            name="direct-booking"
                        />
                    </div>

                    {/* Textarea: Message */}
                    <div className="">
                        <div className="flex items-center gap-2">
                            <MdEditNote className="text-2xl text-on-surface-variant" />
                            <FormLabel
                                label="Maintenance Message"
                                className="text-lg! text-on-surface-variant! font-medium ml-0!"
                            />
                        </div>

                        <p className="text-muted text-sm font-label mb-4">This text will be displayed elegantly on your splash screen while maintenance mode is active.</p>

                        <FormTextArea
                            control={control}
                            name="maintenance-message"
                            placeholder="We are currently refining the sanctuary to bring you an even better experience. We'll be back online tomorrow at 9:00 AM."
                        />
                    </div>

                    {/* Action Area */}
                    <div className="pt-8 border-t border-outline-variant/15 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2 text-on-surface-variant font-label text-xs italic">
                            <FaHistory className="text-lg" />
                            <span>Last updated: Oct 24, 2023</span>
                        </div>
                        <SaveButton disabled={isSubmitting} />
                    </div>
                </div>
            </div>

        </div >
    </>)
}