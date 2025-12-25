
import StatisticCard1 from './statistic-card-1'
import { GlowingBarVerticalChart } from './glowing-bar-vertical-chart'
import { HighlightedMultipleBarChart } from './highlighted-multiple-bar-chart'
import { LineChartContainer } from './line-chart'

export const Dashboard = () => {
  return (
    <section className='p-4 flex flex-col gap-4'>
      <StatisticCard1 />
      <div className='grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4'>
        <GlowingBarVerticalChart />
        <HighlightedMultipleBarChart />
      </div>
      <LineChartContainer />
    </section>
  )
}
