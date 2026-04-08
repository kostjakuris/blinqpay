import React from 'react'
import SectionInfo from '@/src/components/homePage/sectionInfo/SectionInfo'
import People from '@/public/icons/People'

const SmartBanking = () => {
	return (
		<section className={'content-container flex items-center justify-between'}>
			<div>
				<People />
			</div>
			<SectionInfo
				additionalStyles={'mt-[50px]'}
				titleStyles={'text-[37px]!'}
				textStyles={'text-[15px]! mt-[10px]! max-w-[85%]! w-full!'}
				subText={'MOBILE TRANSACTION'}
				blobFill={'rgba(247, 243, 250, 1)'}
				title={
					<>
						Smart Mobile <span className={'text-[#5C0E62]'}>Banking</span>
					</>
				}
				text={
					'Hac sem ut eget tellus diam convallis lacus a, interdum nulla sem adipiscing inw'
				}
				link={'/'}
			/>
		</section>
	)
}

export default SmartBanking
