import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Code, 
  Cpu, 
  Database, 
  Globe, 
  Lightbulb, 
  Wrench, 
  ExternalLink, 
  Github,
  Award,
  BookOpen,
  Target
} from 'lucide-react'

const Projects = () => {
  const skills = [
    { name: 'Programming', level: 85, icon: Code },
    { name: 'Engineering Design', level: 80, icon: Wrench },
    { name: 'Problem Solving', level: 90, icon: Lightbulb },
    { name: 'Technical Analysis', level: 75, icon: Cpu },
    { name: 'Research', level: 70, icon: BookOpen },
    { name: 'Project Management', level: 65, icon: Target }
  ]

  const projects = [
    {
      title: 'Smart Engineering Solution',
      description: 'Developed an innovative engineering solution addressing real-world challenges using modern technology and analytical approaches.',
      technologies: ['Engineering Design', 'Analysis', 'Innovation'],
      status: 'Completed',
      category: 'Engineering Project'
    },
    {
      title: 'Technical Research Project',
      description: 'Conducted comprehensive research on emerging technologies in engineering, analyzing their potential applications and impact.',
      technologies: ['Research', 'Analysis', 'Documentation'],
      status: 'In Progress',
      category: 'Research'
    },
    {
      title: 'Collaborative Team Project',
      description: 'Led a multidisciplinary team project focusing on sustainable engineering practices and environmental considerations.',
      technologies: ['Team Leadership', 'Sustainability', 'Engineering'],
      status: 'Completed',
      category: 'Team Project'
    },
    {
      title: 'Innovation Challenge',
      description: 'Participated in engineering innovation challenges, developing creative solutions to complex technical problems.',
      technologies: ['Innovation', 'Problem Solving', 'Creativity'],
      status: 'Ongoing',
      category: 'Competition'
    }
  ]

  const achievements = [
    {
      title: 'Academic Excellence',
      description: 'Maintained strong academic performance throughout B.Tech program',
      icon: Award
    },
    {
      title: 'Technical Skills Development',
      description: 'Continuously expanding technical knowledge and practical skills',
      icon: Cpu
    },
    {
      title: 'Project Leadership',
      description: 'Successfully led multiple academic and technical projects',
      icon: Target
    }
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Projects & Skills
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Showcasing my journey in engineering, technical projects, and continuous learning
          </p>
        </div>

        {/* Skills Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground">{skill.name}</h3>
                    </div>
                    <Progress value={skill.level} className="mb-2" />
                    <p className="text-sm text-muted-foreground">{skill.level}% Proficiency</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Projects Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <Badge 
                      variant={project.status === 'Completed' ? 'default' : 'secondary'}
                      className="ml-2"
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <Badge variant="outline" className="w-fit">
                    {project.category}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-base">
                    {project.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Github className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Achievements & Recognition
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{achievement.title}</h3>
                    <p className="text-muted-foreground text-sm">{achievement.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-accent/20 rounded-lg p-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Interested in Collaboration?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            I'm always open to discussing new projects, research opportunities, and innovative engineering challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              <Globe className="w-4 h-4 mr-2" />
              Get In Touch
            </Button>
            <Button variant="outline" size="lg">
              <Database className="w-4 h-4 mr-2" />
              View Resume
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Projects

