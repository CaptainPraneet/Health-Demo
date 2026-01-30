import { motion } from "framer-motion";
import { 
  Stethoscope, 
  HeartPulse, 
  Brain, 
  Bone, 
  Baby, 
  Eye,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: HeartPulse,
    title: "Emergency Care",
    description: "24/7 emergency services with rapid response team and state-of-the-art facilities.",
    color: "from-red-500 to-rose-600",
  },
  {
    icon: Stethoscope,
    title: "General Checkup",
    description: "Comprehensive health assessments to keep you at your best health.",
    color: "from-primary to-primary-glow",
  },
  {
    icon: Brain,
    title: "Neurology",
    description: "Expert care for brain and nervous system conditions with advanced diagnostics.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Specialized treatment for bone, joint, and muscle conditions.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Gentle, expert care for infants, children, and adolescents.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description: "Complete eye care from routine exams to complex surgeries.",
    color: "from-cyan-500 to-blue-600",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            World-Class Medical Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive healthcare services with cutting-edge technology 
            and compassionate care for every patient.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group medical-card bg-card rounded-2xl p-6 border border-border hover:border-primary/30"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {service.description}
              </p>
              <button className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
