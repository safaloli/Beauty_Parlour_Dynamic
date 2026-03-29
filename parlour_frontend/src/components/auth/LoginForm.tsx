import { useForm } from "react-hook-form";
import { FormLabel } from "../form/Label";

import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import { FormCheckBox, FormInput } from "../form/Input";
import { FormActionButton, Icon, IconButton, LinkButton } from "../ui/Button";

export interface ICredentials {
    email: string;
    password: string;
}
const CredentialsDTO = z.object({
    email: z.email().nonempty().nonoptional(),
    password: z.string().nonempty().nonoptional()
})

export default function LoginForm() {

    // using React hook form
    const { control, handleSubmit, formState: { isSubmitting, errors } } = useForm({
        defaultValues: {
            email: "",
            password: ""
        },
        resolver: zodResolver(CredentialsDTO)
    })

    const submitHandler = async (data: ICredentials) => {
        try {
            console.log(data)
        } catch (exception) {
            console.log(exception)
        }
    }

    return (<>
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-8" method="POST">
            {/* <!-- Email Field --> */}
            <div className="space-y-2">

                <FormLabel
                    htmlFor="email"
                    label="Professional Email"
                    className="uppercase tracking-widest"
                />
                <div className="relative group">
                    <Icon
                        iconName="mail"
                        className="absolute inset-y-0 left-0 pl-4 pt-4 flex pointer-events-none text-primary"
                    />
                    <FormInput
                        id="email"
                        name="email"
                        control={control}
                        type="email"
                        placeholder="shyam@gmail.com"
                        errMsg={errors?.email?.message}
                    />
                </div>
            </div>

            {/* <!-- Password Field --> */}
            <div className="space-y-2">
                <div className="flex justify-between items-end px-1">
                    <FormLabel
                        label="Secure Password"
                        htmlFor="password"
                        className="uppercase tracking-widest"
                    />
                    <LinkButton
                        to="/forgot-password"
                        title="Forgot?"
                        className="hover:underline text-xs!"
                    />
                </div>

                <div className="relative group">
                    <Icon
                        iconName="lock"
                        className="absolute inset-y-0 left-0 pl-4 pt-4 flex text-primary"
                    />

                    <FormInput
                        id="password"
                        name="password"
                        control={control}
                        type="password"
                        placeholder="Enter your password..."
                        errMsg={errors?.password?.message}
                    />

                    <IconButton
                        className="absolute inset-y-0 right-0 pr-4 "
                        iconName="visibility"
                    />
                </div>
            </div>

            {/* <!-- Remember Me --> */}
            <div className="flex items-center px-1">
                <FormCheckBox
                    id="remember-me"
                    name="remember-me"
                    control={control}
                />
                <FormLabel
                    label="Keep me signed in"
                    htmlFor="remember-me"
                    className="font-medium text-sm ml-3 cursor-pointer"
                />
            </div>

            {/* <!-- CTA Button --> */}
            <FormActionButton
                title="Sign In to Dashboard"
                className=""
                iconName="arrow_forward"
                disabled={isSubmitting}
            />
        </form>
    </>)
}