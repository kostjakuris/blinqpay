import React from 'react'
import LandRover from '@/public/icons/LandRover'
import Avengers from '@/public/icons/Avengers'
import Etsy from '@/public/icons/Etsy'
import Linkedin from '@/public/icons/Linkedin'
import Tiktok from '@/public/icons/Tiktok'

const Logos = () => {
	return (
		<section className={'content-container mt-[70px] flex flex-wrap items-center justify-evenly'}>
			<div>
				<LandRover />
			</div>
			<div>
				<Avengers />
			</div>
			<div>
				<Etsy />
			</div>
			<div>
				<Linkedin />
			</div>
			<div>
				<Tiktok />
			</div>
		</section>
	)
}

export default Logos
