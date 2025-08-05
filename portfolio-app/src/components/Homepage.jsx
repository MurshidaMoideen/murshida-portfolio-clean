import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, MapPin, Mail, Github, Linkedin } from 'lucide-react'

const Homepage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-accent/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-4xl font-bold text-primary-foreground">
                MMK
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Murshida Moideen Kutty
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              B.Tech Student at MEA Engineering College
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <GraduationCap className="w-4 h-4 mr-2" />
                Engineering Student
              </Badge>
              <Badge variant="outline" className="text-sm px-4 py-2">
                <MapPin className="w-4 h-4 mr-2" />
                MEA Engineering College
              </Badge>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/projects">
                <Button size="lg" className="group">
                  View My Projects
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                <Mail className="w-4 h-4 mr-2" />
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate engineering student with a drive for innovation and technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">
                My Journey
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I am currently pursuing my Bachelor of Technology degree at MEA Engineering College, 
                where I am developing a strong foundation in engineering principles and modern technology. 
                My academic journey has been focused on understanding complex technical concepts and 
                applying them to real-world challenges.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Through my studies, I have gained experience in various aspects of engineering, 
                from theoretical foundations to practical applications. I am passionate about 
                leveraging technology to create innovative solutions that can make a positive impact.
              </p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                <Badge variant="secondary">Problem Solving</Badge>
                <Badge variant="secondary">Technical Analysis</Badge>
                <Badge variant="secondary">Innovation</Badge>
                <Badge variant="secondary">Team Collaboration</Badge>
              </div>
            </div>
            
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Education</h4>
                      <p className="text-muted-foreground">B.Tech at MEA Engineering College</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Location</h4>
                      <p className="text-muted-foreground">Kerala, India</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            I'm always interested in discussing new opportunities, projects, and collaborations
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="group">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Homepage

