'use client'

import { ChevronDown, ArrowRight, Calendar, Users } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
  Scale,
} from 'chart.js'
import { Line, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

export default function Dashboard() {
  // Line Chart Data
  const lineChartInfo = [
    { week: 1, completed: 0 },
    { week: 2, completed: 1 },
    { week: 3, completed: 0 },
    { week: 4, completed: 2 },
    { week: 5, completed: 1 },
    { week: 6, completed: 0 },
    { week: 7, completed: 1 },
    { week: 8, completed: 1 },
    { week: 9, completed: 0 },
    { week: 10, completed: 0 },
    { week: 11, completed: 0 },
    { week: 12, completed: 0 },
  ]

  const lineChartData: ChartData<'line', number[], string> = {
    labels: lineChartInfo.map((i) => `Week ${i.week}`),
    datasets: [
      {
        data: lineChartInfo.map((i) => i.completed),
        backgroundColor: '#800080',
        borderColor: '#800080',
        borderWidth: 1,
        cubicInterpolationMode: 'monotone' as const,
      },
    ],
  }

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    font: {
      family: 'Montserrat',
    },
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        suggestedMax: 3,
        ticks: {
          stepSize: 1,
        },
        title: {
          display: true,
          text: 'Modules Completed',
          position: 'top' as const,
        },
      },
      x: {
        ticks: {
          callback: function (
            this: Scale,
            value: string | number,
            index: number
          ): string | null {
            return index % 2 === 1 ? this.getLabelForValue(Number(value)) : null
          },
        },
        title: {
          display: true,
          text: 'Weeks',
        },
      },
    },
  }

  // Doughnut Chart Data
  const doughnutData: ChartData<'doughnut', number[], string> = {
    datasets: [
      {
        label: '',
        data: [50, 50],
        backgroundColor: ['#800080', '#CDB7D9DD'],
        borderColor: ['#800080', '#CDB7D9'],
      },
    ],
  }

  const centerTextPlugin = {
    id: 'centerText',
    beforeDraw: (chart: ChartJS) => {
      const { ctx, width, height } = chart
      ctx.restore()

      const completed = chart.data.datasets[0].data[0]

      const totalText = `${completed}%`
      ctx.font = '700 24px Montserrat, sans-serif'
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'center'
      ctx.fillStyle = '#1f2937'

      const textX = width / 2
      const textY = height / 2
      ctx.fillText(totalText, textX, textY - 10)

      const secondaryText = 'Completed'
      const secondaryTextY = textY + 10
      ctx.font = '12px Montserrat, sans-serif'
      ctx.fillText(secondaryText, textX, secondaryTextY)
      ctx.save()
    },
  }

  const doughnutOptions: ChartOptions<'doughnut'> = {
    cutout: '90%',
    plugins: {
      legend: {
        display: false,
        labels: {
          font: {
            family: 'Montserrat, sans-serif',
          },
        },
      },
    },
  }

  // Module Data
  const modules = [
    {
      number: 6,
      title: 'Data Cleaning & Processing',
      status: 'Completed',
      info: '3 of 3 Lessons Completed',
    },
    {
      number: 7,
      title: 'Data Analysis & Visualization',
      status: 'In Progress',
      info: '1 of 3 Lessons Completed',
    },
    {
      number: 8,
      title: 'Academic Writing & Referencing',
      status: 'Locked',
      info: 'Unlock after completing Module 7',
    },
  ]

  // Progress Analysis Data
  const progressInfo = [
    { title: 'Modules Completed', stat: '6 of 12', end: '50% Completed' },
    { title: 'Average Weekly Study Time', stat: '1.5 hrs', end: 'per week' },
    { title: 'Quiz Pass Rate', stat: '80%', end: 'Quiz Pass Rate' },
  ]

  // Recent Activities Data
  const recentActivities = [
    {
      title: 'Completed Module 6',
      text: 'Data Cleaning & Preprocessing',
      icon: '✓',
      iconBg: 'bg-green-100 text-green-600',
    },
    {
      title: 'Attempted Quiz 6',
      text: 'Score: 80%',
      icon: '📝',
      iconBg: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Downloaded',
      text: 'Data Analysis pdf',
      icon: '⬇',
      iconBg: 'bg-purple-100 text-purple-600',
    },
  ]

  // Helper Functions
  const getBadge = (status: string) => {
    if (status.toLowerCase() === 'completed') {
      return (
        <div className='bg-[#DEFFD8] text-[#1DAE00] flex gap-2 items-center justify-center rounded-[5px] text-xs px-2 py-1.5'>
          <span className="w-3 h-3 rounded-full bg-[#1DAE00] flex items-center justify-center text-white text-[8px]">✓</span>
          <p>{status}</p>
        </div>
      )
    }
    if (status.toLowerCase() === 'in progress') {
      return (
        <div className='bg-[#FFF9E5] text-[#F6B600] flex gap-2 items-center justify-center rounded-[5px] text-xs px-2 py-1.5'>
          <span className="w-3 h-3 rounded-full border border-[#F6B600] border-dashed"></span>
          <p>{status}</p>
        </div>
      )
    }
    return (
      <div className='bg-[#EBEBEB] text-[#848484] flex gap-2 items-center justify-center rounded-[5px] text-xs px-2 py-1.5'>
        <span className="w-3 h-3 text-[#848484]">🔒</span>
        <p>{status}</p>
      </div>
    )
  }

  const getButton = (status: string) => {
    if (status.toLowerCase() === 'completed') {
      return (
        <button className='bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 flex justify-between gap-1 px-4 py-2 rounded-[5px] text-xs items-center'>
          <p>View Summary</p>
          <ArrowRight height={15} />
        </button>
      )
    }
    if (status.toLowerCase() === 'in progress') {
      return (
        <button className='bg-[#800080] text-white hover:bg-[#700070] flex justify-between px-4 py-2 rounded-[5px] text-xs items-center font-semibold'>
          <p>Resume Module</p>
        </button>
      )
    }
    return (
      <button className='text-[#848484] bg-[#EBEBEB] cursor-not-allowed flex justify-between px-4 py-2 rounded-[5px] text-xs items-center font-semibold'>
        <p>Unlock</p>
      </button>
    )
  }

  return (
    <div className='p-4 md:p-6 space-y-6'>
      {/* Welcome Header Section */}
      <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4'>
        <div className='flex-1 w-full'>
          <div className='flex flex-col gap-2'>
            <h1 className='text-2xl md:text-[28px] font-semibold text-gray-900'>
              Welcome back, Raymond
            </h1>
            <div>
              <p className='text-gray-600 text-xs'>
                You&apos;re currently enrolled in:
              </p>
              <h2 className='text-lg font-semibold text-gray-900'>
                Research Technologies & Innovation
              </h2>
            </div>

            <div className='flex items-center space-x-2 text-sm text-gray-600 mt-2'>
              <span className="text-gray-400">⏳</span>
              <span className='text-xs'>
                You have 6 weeks remaining to complete this course
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className='space-y-2 mt-6'>
              <Progress value={50} className='h-3' />
              <p className='text-xs text-gray-600'>
                You&apos;re doing great — just 6 modules to go!
              </p>
            </div>
          </div>
        </div>
        <div className='hidden lg:flex'>
          <span className="text-6xl opacity-60">🧪</span>
        </div>
      </div>

      {/* Week Indicator and Next Session Section */}
      <div className='flex flex-col lg:flex-row gap-6 lg:gap-20 items-start'>
        <div className='flex justify-center lg:justify-start w-full lg:w-auto'>
          <div className='border border-[#D9D9D9] rounded-[5px] flex flex-col gap-[18px] px-4 py-5 items-center'>
            <div className='border-[10px] border-[#FBEFFFCC] rounded-full shadow-[0_4px_10px_0_#80008012]'>
              <div className='h-20 w-20 md:h-30 md:w-30 rounded-full border-4 border-[#80008040] flex flex-col items-center justify-center'>
                <div className='text-base md:text-lg font-bold text-[#800080BF]'>Week</div>
                <div className='text-xl md:text-[28px] font-bold text-[#800080BF]'>7</div>
              </div>
            </div>
            <p className='text-xs text-gray-600 text-center'>
              You&apos;re currently in Week 7 of 12 —<br />
              just 6 weeks to go!
            </p>
          </div>
        </div>

        {/* Next Session */}
        <div className='w-full lg:w-auto'>
          <div className='flex flex-col gap-2 p-4 rounded-[5px] shadow-sm border items-start'>
            <p className='text-[10px] text-[#1E1E1E99] uppercase'>
              NEXT LIVE SESSION
            </p>
            <div>
              <h3 className='text-sm font-semibold'>Data Analysis & Visualization</h3>
              <p className='text-[#1E1E1EB2] text-xs font-semibold'>
                with Dr. Trisha Okonkwo
              </p>
            </div>
            <div className='space-y-2'>
              <div className='flex items-center space-x-2 text-sm text-gray-600'>
                <Calendar className="w-4 h-4" />
                <span className='text-xs font-[500]'>
                  Wed, Aug 7 • 3:00 PM – 4:30 PM (WAT)
                </span>
              </div>
              <div className='flex items-center space-x-2 text-sm text-gray-600'>
                <Users className="w-4 h-4" />
                <span className='text-xs font-[500]'>Live on Zoom</span>
              </div>
            </div>
            <button className='bg-[#800080] text-white hover:bg-[#700070] rounded-[5px] px-4 py-2 text-xs font-semibold self-end mt-2 w-full lg:w-auto'>
              JOIN SESSION
            </button>
          </div>
        </div>
      </div>

      {/* Modules Section */}
      <div className='flex-1'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {modules.map((module) => (
            <div key={module.title} className='flex flex-col p-4 border-[0.5px] border-[#D9D9D9] rounded-[5px] items-start gap-5'>
              <div className='flex flex-col gap-2 items-start w-full'>
                <p className='text-[12px] text-[#1E1E1E99]'>Module {module.number}</p>
                <h3 className='text-sm font-[600]'>{module.title}</h3>
                {getBadge(module.status)}
                <p className='text-xs text-[#1E1E1E99] font-[600]'>{module.info}</p>
              </div>
              {getButton(module.status)}
            </div>
          ))}
        </div>
      </div>

      {/* Progress Analysis and Recent Activities Section */}
      <div className='flex flex-col lg:flex-row gap-6 lg:gap-20 items-start'>
        <div className='flex-1 w-full'>
          <div className='flex flex-col gap-5'>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
              <h2 className='text-lg font-semibold'>Progress Analysis</h2>
              <select
                defaultValue='this-week'
                className='w-full sm:w-32 px-3 py-2 border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#800080] text-[10px]'
              >
                <option value='this-week'>This Week</option>
                <option value='last-month'>Last Month</option>
              </select>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6'>
              {progressInfo.map((i) => (
                <div key={i.title} className='flex flex-col border-[0.5px] p-4 rounded-[5px] shadow-xs'>
                  <p className='text-xs'>{i.title}</p>
                  <p className='text-[22px] font-semibold'>{i.stat}</p>
                  <p className='text-xs'>{i.end}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className='w-full lg:w-auto lg:min-w-[280px]'>
          <div className='flex flex-col py-6 px-4 gap-4 items-start justify-start border rounded-[5px]'>
            <h2 className='text-base font-bold'>Recent Activities</h2>
            <div className='flex flex-col gap-3 w-full'>
              {recentActivities.map((a) => (
                <div key={a.title} className='flex items-start justify-start gap-2'>
                  <div className={`mt-1 w-4 h-4 rounded flex items-center justify-center text-xs ${a.iconBg}`}>
                    {a.icon}
                  </div>
                  <div>
                    <p className='text-xs font-semibold'>{a.title}</p>
                    <p className='text-[10px] font-light'>{a.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className='bg-transparent border-none text-[#800080] text-[10px] flex self-center items-center hover:text-[#700070]'>
              View all activities <ChevronDown className='h-4 w-4 ml-1' />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section - Line Graph, Certificate Progress, and Encouragement */}
      <div className='flex flex-col lg:flex-row gap-5 items-start'>
        <div className='flex-1 w-full'>
          <div className='h-60 md:h-75 border-[0.5px] p-4 rounded-[5px]'>
            <Line options={lineChartOptions} data={lineChartData} />
          </div>
        </div>
        
        <div className='flex flex-col sm:flex-row lg:flex-col gap-5 w-full lg:w-auto'>
          {/* Certificate Progress */}
          <div className='flex flex-col items-center border-[0.5px] p-4 rounded-[5px] gap-5 flex-1 lg:flex-none'>
            <h2 className='text-base font-bold text-nowrap'>Certificate Progress</h2>
            <div className='flex justify-center items-center h-20 md:h-25'>
              <Doughnut
                data={doughnutData}
                options={doughnutOptions}
                plugins={[centerTextPlugin]}
              />
            </div>
            <button className='bg-transparent border-none text-[#800080] flex text-xs hover:bg-purple-50 text-nowrap items-center hover:text-[#700070]'>
              <p>View requirements</p> <ChevronDown className='h-4 w-4 ml-1' />
            </button>
          </div>

          {/* Encouragement */}
          <div className='flex items-start border-[0.5px] p-4 rounded-[5px] gap-3 flex-1 lg:flex-none'>
            <div>
              <span className="text-yellow-500 text-sm">⭐⭐</span>
            </div>
            <p className='text-xs text-gray-600'>
              Small progress is still progress. You are doing great!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}