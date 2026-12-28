import { HeroSection } from "@components/HeroSection";
import { LoadingSpinner } from "@components/LoadingSpinner";
import { PageWrapper } from "@components/PageWrapper";
import { RadioGroup } from "@headlessui/react";
import { useSendEmail } from "api/sendEmail";
import * as React from "react";
import { useForm } from "react-hook-form";

const chatPrompts = [
	{ id: 3, message: `Tell me about the project you're working on` },
	{ id: 4, message: "Tell me the coolest thing you learned recently" },
	{ id: 5, message: `Tell me whatever you want, I'm not your boss!` },
];

const workPrompts = [
	{ id: 0, message: `I'd like to work with you` },
	{ id: 1, message: "I have a project idea for you" },
	{ id: 2, message: "Other" },
];

const metadata = {
	title: "Contact Me",
	description: "Send me a message about work or just say hi!",
};

export default function Contact() {
	const [prompts, setPrompts] = React.useState(chatPrompts);
	const [selectedPrompt, setSelectedPrompt] = React.useState(
		chatPrompts[0].message,
	);
	const { handleSubmit, register, reset } = useForm({
		defaultValues: {
			name: "",
			email: "",
			message: "",
			website: "",
		},
	});

	const { mutate, isPending } = useSendEmail();

	const onSubmit = (rawFormData: any) => {
		mutate(
			{ ...rawFormData, prompt: selectedPrompt },
			{
				onSuccess: () => {
					reset();
					setSelectedPrompt(prompts[0].message);
				},
			},
		);
	};

	function classNames(...classes) {
		return classes.filter(Boolean).join(" ");
	}

	return (
		<PageWrapper metadata={metadata}>
			<div className="px-3 md:px-5">
				<HeroSection
					title="Contact Me"
					subtitle="I love meeting new people! Would you like to..."
				>
					<div className="mt-4 flex rounded-md bg-gray-800 text-sm leading-none text-white">
						<button
							className={`rounded-l-md px-3 py-3 transition-colors duration-150 ease-in hover:border-red-700 hover:bg-red-700 focus:z-10 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none sm:px-6 ${
								prompts[0].id === 3 ? "bg-red-700" : "bg-gray-800"
							}`}
							onClick={() => {
								setPrompts(chatPrompts);
								setSelectedPrompt(chatPrompts[0].message);
							}}
						>
							Just Say Hi
						</button>
						<button
							className={`rounded-r-md px-3 py-3 transition-colors duration-150 ease-in hover:border-red-700 hover:bg-red-700 focus:z-10 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none sm:px-6 ${
								prompts[0].id === 0 ? "bg-red-700" : "bg-gray-800"
							}`}
							onClick={() => {
								setPrompts(workPrompts);
								setSelectedPrompt(workPrompts[0].message);
							}}
						>
							Work With Me
						</button>
					</div>
				</HeroSection>
				<section className="my-8 w-full rounded-md">
					<form
						className="w-full space-y-4 rounded-lg"
						onSubmit={handleSubmit(onSubmit)}
						autoComplete="off"
					>
						<div>
							<label
								htmlFor="name"
								className="text-base font-semibold text-gray-200"
							>
								Name
							</label>
							<input
								{...register("name")}
								id="name"
								name="name"
								className="mt-2 w-full rounded-md border border-gray-700 bg-gray-800 p-2 text-gray-200 placeholder-gray-400 focus:border-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-0 focus:outline-none sm:text-sm"
								placeholder="Your name"
								type="text"
								required
								maxLength={100}
							/>
						</div>
						<div>
							<label
								htmlFor="email"
								className="text-base font-semibold text-gray-200"
							>
								Email
							</label>
							<input
								{...register("email")}
								id="email"
								name="email"
								className="mt-2 w-full rounded-md border border-gray-700 bg-gray-800 p-2 text-gray-200 placeholder-gray-400 focus:border-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-0 focus:outline-none sm:text-sm"
								placeholder="Your email"
								type="email"
								required
								maxLength={100}
							/>
						</div>
						<RadioGroup value={selectedPrompt} onChange={setSelectedPrompt}>
							<RadioGroup.Label className="text-base font-semibold text-gray-200">
								Select a Prompt
							</RadioGroup.Label>
							<div className="mt-2 -space-y-px divide-y divide-gray-700 rounded-md border border-gray-700 bg-gray-800">
								{prompts.map((prompt, i) => (
									<RadioGroup.Option
										key={prompt.id}
										value={prompt.message}
										className={({ checked }) =>
											classNames(
												i === 0 ? "rounded-tl-md rounded-tr-md" : "",
												i === prompts.length - 1
													? "rounded-bl-md rounded-br-md"
													: "",
												checked ? "bg-gray-700" : "",
												"relative p-3 flex cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-red-600 focus:border-red-600",
											)
										}
									>
										{({ checked }) => (
											<div className="flex space-x-4">
												<div className="flex items-center">
													<span
														className={classNames(
															checked
																? "bg-red-600 border-gray-700 outline-none ring-2 ring-offset-1 ring-red-600 ring-offset-gray-700"
																: "border-gray-500",
															"h-4 w-4 mt-0.5 cursor-pointer rounded-full border flex items-center justify-center",
														)}
														aria-hidden="true"
													>
														<span
															className={classNames(
																checked ? "bg-gray-700" : "",
																"rounded-full w-1.5 h-1.5",
															)}
														/>
													</span>
												</div>
												<RadioGroup.Label
													as="span"
													className="block text-sm font-normal text-gray-200"
												>
													{prompt?.message}
												</RadioGroup.Label>
											</div>
										)}
									</RadioGroup.Option>
								))}
							</div>
						</RadioGroup>
						<div>
							<label
								htmlFor="message"
								className="text-base font-semibold text-gray-200"
							>
								Message
							</label>
							<textarea
								{...register("message")}
								id="message"
								name="message"
								className="mt-2 w-full rounded-md border border-gray-700 bg-gray-800 p-2 text-gray-200 placeholder-gray-400 focus:border-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-0 focus:outline-none sm:text-sm"
								placeholder="Your message"
								required
								rows={5}
								maxLength={2000}
							/>
						</div>
						{/* People can't see this field, but bots fill it in. The API ignores messages that have it. */}
						<div className="hidden" aria-hidden="true">
							<label htmlFor="website">Leave this empty</label>
							<input
								{...register("website")}
								id="website"
								type="text"
								tabIndex={-1}
								autoComplete="off"
							/>
						</div>
						<button
							type="submit"
							disabled={isPending}
							className="mt-4 inline-flex items-center rounded-md border-2 border-gray-800 bg-gray-800 px-4 py-2 text-sm leading-4 font-medium text-white hover:border-red-700 hover:bg-red-700 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none"
						>
							Submit
							{isPending && <LoadingSpinner />}
						</button>
					</form>
				</section>
			</div>
		</PageWrapper>
	);
}
