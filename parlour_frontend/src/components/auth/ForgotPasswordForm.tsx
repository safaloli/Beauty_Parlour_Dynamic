import { useForm } from "react-hook-form";
import { FormInput } from "../form/Input";
import { FormLabel } from "../form/Label";
import { FormActionButton, Icon, LinkButton } from "../ui/Button";

import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";


const EmailDTO = z.object({
    email: z.email().nonempty().nonoptional()
})
export default function ForgotPasswordForm() {
    const { control, handleSubmit, formState: { isSubmitting, errors } } = useForm({
        defaultValues: {
            email: ""
        },
        resolver: zodResolver(EmailDTO)
    })

    const submitHandler = async (data: { email: string }) => {
        try {
            console.log(data)
        } catch (exception) {
            console.log(exception)
        }
    }
    return (<>
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-8" method="POST">
            {/* <!-- Form Field --> */}
            <div className="space-y-2">
                <FormLabel
                    className="text-sm!"
                    htmlFor="email"
                    label="Professional Email"
                />

                <div className="relative group">
                    <Icon
                        iconName="mail"
                        className="absolute inset-y-0 left-0 pl-4 pt-4 flex text-primary"
                    />
                    <FormInput
                        name="email"
                        control={control}
                        errMsg={errors?.email?.message}
                        id="email"
                        placeholder="safal@gmail.com"
                    />
                </div>
            </div>

            {/* <!-- Primary Action --> */}
            <FormActionButton
                title="Send Reset Link"
                disabled={isSubmitting}
                iconName="arrow_forward"
            />

            {/* <!-- Back to Login --> */}
            <div className="pt-4 text-center">
                <LinkButton
                    title="Back to Login"
                    to="/login"
                    className="font-semibold text-primary  py-2 px-4 rounded-full hover:underline"
                />
            </div>
        </form>
    </>)
}