import Image from "next/image";

export const ProfileCard = () => {
	return (
		<div className="my-4 flex w-72 items-center justify-center rounded-md bg-gray-800 py-4">
			<Image
				className="h-[60px] w-[60px] rounded-full object-cover"
				height={60}
				width={60}
				src="/profile.jpg"
				alt="profile"
			/>
			<div className="ml-4">
				<p className="text-md font-medium text-gray-200">Caleb Lovell</p>
				<p className="truncate text-sm text-gray-400">Frontend Engineer</p>
			</div>
		</div>
	);
};
