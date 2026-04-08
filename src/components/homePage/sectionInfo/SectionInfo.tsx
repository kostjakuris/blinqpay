import React, { ReactNode } from 'react'
import styles from './section-info.module.scss'
import Link from 'next/link'
import ArrowRight from '@/public/icons/ArrowRight'
import Blob from '@/public/icons/Blob'

interface SectionInfoProps {
	title: ReactNode
	titleStyles?: string
	textStyles?: string
	text: string
	link: string
	blobFill?: string
	additionalStyles?: string
	subText?: string
	isLink?: boolean
	blobClassName?: string
}

const SectionInfo = ({
	title,
	text,
	link,
	blobFill,
	additionalStyles,
	subText,
	titleStyles,
	textStyles,
	isLink = true,
	blobClassName,
}: SectionInfoProps) => {
	return (
		<div className={`relative isolate w-full max-w-[30%] ${additionalStyles ?? ''}`}>
			<div className={styles.sectionInfo__blob}>
				<Blob fill={blobFill} className={blobClassName} />
			</div>
			<p className={'text-large-bold text-light-red! mb-[4px] text-[13px]!'}>{subText}</p>
			<h2
				className={`text-superlarge-extrabold text-extra-light-gray z-10 ${titleStyles ?? 'text-[40px]!'}`}
			>
				{title}
			</h2>
			<p
				className={`text-base-bold text-extra-light-gray z-10 mt-[4px] leading-[129%]! tracking-[4%]! ${textStyles ?? ''}`}
			>
				{text}
			</p>
			{isLink && (
				<Link className={styles.sectionInfo__link} href={link}>
					Learn more <ArrowRight />
				</Link>
			)}
		</div>
	)
}

export default SectionInfo
