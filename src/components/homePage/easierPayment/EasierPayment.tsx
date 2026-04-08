import React from 'react'
import SectionInfo from '@/src/components/homePage/sectionInfo/SectionInfo'
import Tablet from '@/public/icons/Tablet'

const EasierPayment = () => {
	return (
		<section className={'content-container mt-[70px] flex items-center justify-between bg-white'}>
			<SectionInfo
				titleStyles={'text-[37px]!'}
				textStyles={'text-[15px]!'}
				subText={'CREDIT CARD'}
				additionalStyles={'mx-auto'}
				blobFill={'rgba(247, 243, 250, 1)'}
				title={
					<>
						Payment <span className={'text-[#5C0E62]'}>Gets Easier</span>
					</>
				}
				text={
					'Hac sem ut eget tellus diam convallis lacus a, interdum nulla sem adipiscing inw'
				}
				link={'/'}
			/>
			<div>
				<Tablet />
			</div>
		</section>
	)
}

export default EasierPayment
