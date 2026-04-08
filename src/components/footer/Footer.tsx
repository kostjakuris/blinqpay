import React from 'react'
import styles from './footer.module.scss'
import Logo from '@/public/icons/Logo'
import Link from 'next/link'
import Instagram from '@/public/icons/Instagram'
import Twitter from '@/public/icons/Twitter'
import LinkedInFooter from '@/public/icons/LinkedInFooter'

const services = [
	'Design',
	'Coding',
	'Development',
	'Marketing',
	'Digital Marketing',
	'Product Design',
]
const products = ['Hotel Management', 'Task Management', 'Micro Finance', 'Industry', 'Drinks']
const company = ['Las Vegas', 'New York', 'Tokyo', 'Paris']

const FooterColumn = ({ title, links }: { title: string; links: string[] }) => (
	<div className={styles.footer__column}>
		<h4 className={styles.footer__columnTitle}>{title}</h4>
		<ul className={styles.footer__columnList}>
			{links.map((link) => (
				<li key={link}>
					<Link href='/' className={styles.footer__columnLink}>
						{link}
					</Link>
				</li>
			))}
		</ul>
	</div>
)

const Footer = () => {
	return (
		<footer className={styles.footer}>
			<div className={'content-container w-full pt-[240px] pb-[139px] pl-[18px]!'}>
				<div className={styles.footer__inner}>
					<div className={styles.footer__brand}>
						<Logo />
						<div className={styles.footer__social}>
							<a href='/' className={styles.footer__socialLink} aria-label='Instagram'>
								<Instagram />
							</a>
							<a href='/' className={styles.footer__socialLink} aria-label='Twitter'>
								<Twitter />
							</a>
							<a href='/' className={styles.footer__socialLink} aria-label='LinkedInFooter'>
								<LinkedInFooter />
							</a>
						</div>
						<div className={styles.footer__copyright}>
							<span>©</span>
							<div>
								<p>Copy Right 2021.</p>
								<p className={'mt-[7px]'}>All rights reserved</p>
							</div>
						</div>
					</div>
					<FooterColumn title='Services' links={services} />
					<FooterColumn title='Product' links={products} />
					<FooterColumn title='Company' links={company} />
				</div>
			</div>
		</footer>
	)
}

export default Footer
