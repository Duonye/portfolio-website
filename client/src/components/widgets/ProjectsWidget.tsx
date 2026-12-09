import { TrendingUp, Users, GitBranch, Code } from 'lucide-react'
import { projects } from '../../data/projects'

const ProjectStatsWidget = () => {
  const stats = [
    { icon: <GitBranch size={18} />, value: projects.length, label: 'Public Projects' },
    { icon: <Users size={18} />, value: projects.filter(project => project.collaborators).length, label: 'Team Projects' },
    { icon: <Code size={18} />, value: projects.filter(project => project.category === 'mobile').length, label: 'Mobile Projects' },
    { icon: <TrendingUp size={18} />, value: new Set(projects.flatMap(project => project.technologies)).size, label: 'Technologies Shown' },
  ]

  return (
    <div className="h-full p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
          <TrendingUp size={24} className="text-white" />
        </div>
        <h3 className="text-xl font-bold">Project Stats</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="text-center p-4 rounded-xl bg-gray-800/30">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              {stat.value}
            </div>
            <div className="flex items-center justify-center gap-2 mt-2 text-sm text-gray-400">
              {stat.icon}
              {stat.label}
            </div>
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default ProjectStatsWidget
