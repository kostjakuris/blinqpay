'use client'
import React from 'react'
import styles from './header.module.scss'
import Link from 'next/link'
import Logo from '@/public/icons/Logo'

const Header = () => {
	return (
		<header className={styles.header}>
			<div className={'content-container flex items-center justify-between pt-[30px]'}>
				<div data-component='logo'>
					<Link href='/' className={'outline-none'}>
						<Logo />
					</Link>
				</div>
				<nav
					data-component='header__nav'
					className={'max-tablet:hidden text-base-regular font flex w-full items-center'}
				>
					<ul
						data-component='header__nav_list'
						className={'m-auto flex w-fit items-center gap-[38px]'}
					>
						<li className={styles.header__nav_items}>
							<Link href={'/public'}>Products</Link>
						</li>
						<li className={styles.header__nav_items}>
							<Link href={'/public'}>Developers</Link>
						</li>
						<li className={styles.header__nav_items}>
							<Link href={'/public'}>Company</Link>
						</li>
						<li className={styles.header__nav_items}>
							<Link href={'/public'}>Pricing</Link>
						</li>
					</ul>
					<div
						data-component='header__nav_buttons'
						className={'text-base-bold flex items-center gap-[38px]'}
					>
						<Link href={'/'} className={styles.header__nav_items}>
							Support
						</Link>
						<button className={styles.header__signUp_button}>Sign in</button>
					</div>
				</nav>
			</div>
		</header>
	)
}

export default Header
