function FileForm() {
	return (
		<div className="bg-white rounded-2xl border border-grayscale  shadow-xl shadow-black/10 pt-10 pb-8 px-4 lg:px-8">
			<h2 className="text-center text-2xl lg:text-2xl text-dark2 font-medium mb-8">
				Prześlij dokument do analizy
			</h2>

			<form className="flex flex-col w-full">
				<div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-grayscale bg-background/50  py-12 w-full hover:bg-background/80 duration-500 transition-color hover:border-dark2 relative overflow-hidden">
					<input type="file" className="opacity-0 absolute inset-0 cursor-pointer " />
					<div className=" flex items-center gap-6 flex-col sm:flex-row">
						<svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M33.9999 50.0001V27.6001M33.9999 27.6001L43.5999 37.2001M33.9999 27.6001L24.3999 37.2001"
								stroke="#1C274C"
								strokeWidth="4"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
							<path d="M46.8 18H34H21.2" stroke="#1C274C" strokeWidth="4" strokeLinecap="round" />
							<path
								d="M2 34C2 18.915 2 11.3726 6.6863 6.6863C11.3726 2 18.915 2 34 2C49.0848 2 56.6275 2 61.3136 6.6863C66 11.3726 66 18.915 66 34C66 49.0848 66 56.6275 61.3136 61.3136C56.6275 66 49.0848 66 34 66C18.915 66 11.3726 66 6.6863 61.3136C2 56.6275 2 49.0848 2 34Z"
								stroke="#14345B"
								strokeWidth="4"
							/>
						</svg>

						<div className="flex flex-col gap-2.5">
							<p className=" text-dark2 font-medium text-2xl"> Dodaj zdjęcie lub PDF</p>
							<p className="text-grayscale-200  text-sm tracking-wide">
								Przeciągnij plik tutaj lub wybierz
							</p>
						</div>
					</div>
				</div>

				<div className="my-5 relative z-0 w-full text-center flex justify-center">
					<p className="text-2xl lg:text-xl text-dark2 font-medium w-fit text-center px-4 relative z-2 bg-white">
						lub
					</p>
					<div className="absolute  bg-grayscale z-1 h-px w-full top-1/2 -y-translate-y-1/2"></div>
				</div>
				<div className="w-full mb-6">
					<input
						type="text"
						className="w-full placeholder:font-sans  bg-white border placehlolder:text-black text-dark2 border-grayscale rounded-lg px-6  text-sm leading-5 placeholder:leading-5 py-2.5 outline-background"
						placeholder="Lub wklej treść dokumentu..."
					/>
				</div>
				<button
					type="submit"
					className="self-center text-white bg-dark2 px-16 py-2.5 font-medium rounded-lg cursor-pointer hover:bg-dark2/90 duration-400 transition-colors tracking-wide">
					Analizuj
				</button>
			</form>
		</div>
	)
}

export default FileForm
