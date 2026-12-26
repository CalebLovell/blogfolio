import { LoadingSpinner } from '@components/LoadingSpinner';
import { container, PageTitle, SiteLayout } from '@components/site/SiteLayout';
import { useSendEmail } from 'api/sendEmail';
import { useForm } from 'react-hook-form';

const topics = [`Just saying hi`, `I'd like to work with you`];

const metadata = {
	title: `Contact Me`,
	description: `Send me a message about work or just say hi!`,
};

const emptyForm = { name: ``, email: ``, prompt: ``, message: ``, website: `` };

const label = `block mb-2 font-bold`;
const field = `w-full px-4 py-3 bg-white border rounded-md border-[#6b7a70] text-ink focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600`;

export default function Contact() {
	const { handleSubmit, register, reset } = useForm({ defaultValues: emptyForm });
	const { mutate, isPending } = useSendEmail();

	// The topic is optional, and the email says so when it's missing
	const onSubmit = (data: typeof emptyForm) => mutate({ ...data, prompt: data.prompt || `No topic chosen` }, { onSuccess: () => reset() });

	return (
		<SiteLayout metadata={metadata}>
			<PageTitle title='Say hi, or work with me'>
				<p>I love meeting new people!</p>
			</PageTitle>
			<div className={`${container} pb-16 lg:pb-24`}>
				<form className='max-w-2xl space-y-6' onSubmit={handleSubmit(onSubmit)} autoComplete='off'>
					<fieldset>
						<legend className={label}>What&apos;s it about?</legend>
						<div className='grid gap-3 sm:grid-cols-2'>
							{topics.map(topic => (
								<label
									key={topic}
									className='flex items-center gap-3 px-4 font-medium border rounded-md cursor-pointer min-h-[56px] border-[#6b7a70] has-[:checked]:bg-leaf has-[:checked]:border-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-600'
								>
									<input {...register(`prompt`)} type='radio' value={topic} className='w-5 h-5 accent-ink' />
									{topic}
								</label>
							))}
						</div>
					</fieldset>
					<div className='grid gap-6 sm:grid-cols-2'>
						<div>
							<label htmlFor='name' className={label}>
								Name
							</label>
							<input {...register(`name`)} id='name' type='text' required maxLength={100} className={field} />
						</div>
						<div>
							<label htmlFor='email' className={label}>
								Email
							</label>
							<input {...register(`email`)} id='email' type='email' required maxLength={100} className={field} />
						</div>
					</div>
					<div>
						<label htmlFor='message' className={label}>
							Message
						</label>
						<textarea {...register(`message`)} id='message' required rows={6} maxLength={2000} className={field} />
					</div>
					{/* People can't see this field, but bots fill it in. The API ignores messages that have it. */}
					<div className='hidden' aria-hidden='true'>
						<label htmlFor='website'>Leave this empty</label>
						<input {...register(`website`)} id='website' type='text' tabIndex={-1} autoComplete='off' />
					</div>
					<button
						type='submit'
						disabled={isPending}
						className='inline-flex items-center px-8 font-bold text-white rounded-md min-h-[52px] bg-ink hover:opacity-90 disabled:opacity-70 focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-blue-600'
					>
						Send message
						{isPending && <LoadingSpinner />}
					</button>
				</form>
			</div>
		</SiteLayout>
	);
}
