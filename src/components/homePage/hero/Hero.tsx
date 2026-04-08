import React from 'react'
import styles from './hero.module.scss'
import Statistics from '@/public/icons/Statistics'

const Hero = () => {
	return (
		<section className={`${styles.hero} content-large-container`}>
			<div className={'content-big-container flex w-full items-center justify-between'}>
				<div className={'w-full max-w-[35%]'}>
					<h1 className={styles.hero__title}>Get Your Payment Faster</h1>
					<p className={styles.hero__text}>
						Blinqpay helps businesses in Africa get paid by anyone, anywhere in the world
					</p>
					<button className={styles.hero__button}>Start Now</button>
				</div>
				<div>
					<Statistics />
				</div>
			</div>
		</section>
	)
}

export default Hero
