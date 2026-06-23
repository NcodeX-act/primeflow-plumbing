import { motion } from 'framer-motion'
import { Award, Briefcase } from 'lucide-react'
import { teamMembers } from '@/data/team'

const Team = () => (
  <section id="team" className="section-padding bg-gray-50">
    <div className="container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="text-orange font-semibold text-lg mb-2 block">Our Team</span>
        <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Meet Our Expert Plumbers</h2>
        <p className="text-gray-600 text-lg">Our team of certified professionals is dedicated to providing the highest quality plumbing services.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamMembers.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="relative overflow-hidden aspect-[3/4]">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy mb-1">{member.name}</h3>
                <p className="text-orange font-medium mb-4">{member.position}</p>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Briefcase className="w-4 h-4 mr-2 text-orange" />
                    {member.experience}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {member.certifications.map((cert) => (
                      <span key={cert} className="inline-flex items-center px-2 py-1 bg-orange/10 text-orange rounded text-xs font-medium">
                        <Award className="w-3 h-3 mr-1" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default Team
