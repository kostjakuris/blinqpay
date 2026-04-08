import React from 'react'
import styles from './testimonials.module.scss'
import SectionInfo from '@/src/components/homePage/sectionInfo/SectionInfo'
import FirstMan from '@/public/icons/FirstMan'
import SecondMan from '@/public/icons/SecondMan'
import FirstWoman from '@/public/icons/FirstWoman'
import SecondWoman from '@/public/icons/SecondWoman'
import ThirdWoman from '@/public/icons/ThirdWoman'
import Blob from '@/public/icons/Blob'

const Testimonials = () => {
	return (
		<section className={styles.testimonials}>
			<div className={'content-big-container'} style={{ paddingTop: '11.13vw' }}>
				<div className={'flex w-full items-end justify-between'}>
					<SectionInfo
						titleStyles={'text-white!'}
						blobClassName={'opacity-15!'}
						blobFill={'rgba(252, 249, 254, 1)'}
						isLink={false}
						title={
							<>
								What Our <span className={'text-[#5C0E62]'}>Customer</span> Are saying
							</>
						}
						textStyles={'mt-[39px]! text-white!'}
						text={
							'Hac sem ut eget tellus diam convallis lacus a, interdum nulla sem adipiscing inw'
						}
						link={'/'}
					/>
					<div className={'flex w-full max-w-[50%] justify-evenly'}>
						<div className={'flex flex-col justify-around'}>
							<div className={'mt-[72px] flex flex-col items-center'}>
								<SecondMan
									className={'drop-shadow-[0px_29px_23px_0px_rgba(92,14,98,0.08)]'}
								/>
								<p
									className={
										'text-base-bold mt-[25px] w-fit max-w-[367px] text-center text-white'
									}
								>
									Hac sem ut eget tellus diam convallis lacus a, interdum nulla sem lacus
									a, interdum nulla sem adipiscing inw
								</p>
								<h5 className={styles.testimonial__title}>LEO MAYNUS</h5>
								<p className={styles.testimonial__subTitle}>CEO at Softpanda</p>
							</div>
							<div className={'mt-[102px] ml-auto'}>
								<SecondWoman />
							</div>
						</div>
						<div className={'flex w-full max-w-[40%] flex-col justify-between'}>
							<div>
								<FirstMan className={'mr-[30px] ml-auto'} />
							</div>
							<div>
								<FirstWoman className={'mx-auto'} />
							</div>
							<div>
								<ThirdWoman className={'mb-[20px] ml-auto'} />
							</div>
						</div>
					</div>
				</div>
				<div className={`${styles.testimonial__banner} content-container`}>
					<div className={'relative isolate w-fit'}>
						<h2 className={'text-superlarge-extrabold text-extra-light-gray text-[40px]'}>
							What Are You <span className={'text-[#5C0E62]'}>Waiting For?</span>
						</h2>
						<div className={'absolute -top-[50px] -left-[45px] -z-1'}>
							<Blob fill={'rgba(247, 243, 250, 1)'} />
						</div>
					</div>
					<button className={styles.testimonial__button}>Try Blinqpay</button>
				</div>
			</div>
		</section>
	)
}

export default Testimonials
