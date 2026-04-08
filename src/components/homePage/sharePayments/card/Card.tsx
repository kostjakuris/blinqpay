import React, { FC } from 'react'
import styles from '@/src/components/homePage/sharePayments/share-payments.module.scss'

interface CardProps {
	icon: React.ReactNode
	additionalStyles?: string
	title: string
	text: string
}

const Card: FC<CardProps> = ({ icon, additionalStyles, text, title }) => {
	return (
		<div className={`${styles.sharePayments__card} ${additionalStyles ?? ''}`}>
			<div>
				<div>{icon}</div>
				<h4 className={'text-large-bold text-dark-gray'}>{title}</h4>
				<p
					className={
						'text-base-regular text-light-gray mt-[8px] leading-[120%] tracking-[0.075em]'
					}
				>
					{text}
				</p>
			</div>
		</div>
	)
}

export default Card
