import React from 'react'
import SectionInfo from '@/src/components/homePage/sectionInfo/SectionInfo'
import PeoplePhotos from '@/public/icons/PeoplePhotos'

const SafeThings = () => {
	return (
		<section className={'content-large-container mt-[173px] flex justify-between bg-white'}>
			<SectionInfo
				titleStyles={'text-[37px]!'}
				textStyles={'text-[15px]!'}
				subText={'SECURE TRANSACTION'}
				additionalStyles={'mx-auto mt-[45px] max-w-[22%]!'}
				blobFill={'rgba(247, 243, 250, 1)'}
				title={
					<>
						Safe Yours <span className={'text-[#5C0E62]'}>Savings</span>
					</>
				}
				text={
					'Hac sem ut eget tellus diam convallis lacus a, interdum nulla sem adipiscing inw'
				}
				link={'/'}
			/>
			<div>
				<PeoplePhotos />
			</div>
		</section>
	)
}

export default SafeThings
