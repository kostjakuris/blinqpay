import React from 'react'
import styles from './share-payments.module.scss'
import Man from '@/public/icons/Man'
import Card from '@/src/components/homePage/sharePayments/card/Card'
import Cache from '@/public/icons/Cache'
import Analytics from '@/public/icons/Analytics'
import Receipt from '@/public/icons/Receipt'
import SectionInfo from '@/src/components/homePage/sectionInfo/SectionInfo'

const SharePayments = () => {
	return (
		<section className={styles.sharePayments}>
			<div className={'content-container flex w-full justify-between gap-[120px]'}>
				<div className={styles.sharePayments__cards}>
					<Card
						icon={<Man />}
						title={'Easy Access'}
						text={'Now track all of your transaction easily.'}
					/>
					<Card
						icon={<Cache />}
						title={'Cashflow Visiblity'}
						text={'Now track all of your transaction easily.'}
					/>
					<Card
						icon={<Analytics />}
						title={'Use You Connect'}
						text={'Now track all of your transaction easily.'}
					/>
					<Card
						icon={<Receipt />}
						title={'Manage Invoicing'}
						text={'Now track all of your transaction easily.'}
					/>
				</div>
				<SectionInfo
					title={
						<>
							Make & Share <span className={'text-[#5C0E62]'}>Payments</span> With Community
						</>
					}
					text={
						'Hac sem ut eget tellus diam convallis lacus a, interdum nulla sem adipiscing inw'
					}
					link={'/'}
				/>
			</div>
		</section>
	)
}

export default SharePayments
