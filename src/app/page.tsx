import Hero from '@/src/components/homePage/hero/Hero'
import SharePayments from '@/src/components/homePage/sharePayments/SharePayments'
import Logos from '@/src/components/homePage/logos/Logos'
import EasierPayment from '@/src/components/homePage/easierPayment/EasierPayment'
import SmartBanking from '@/src/components/homePage/smartBanking/SmartBanking'
import SafeThings from '@/src/components/homePage/safeThings/SafeThings'
import Testimonials from '@/src/components/homePage/testimonials/Testimonials'

export default function Home() {
	return (
		<main>
			<Hero />
			<SharePayments />
			<Logos />
			<EasierPayment />
			<SmartBanking />
			<SafeThings />
			<Testimonials />
		</main>
	)
}
