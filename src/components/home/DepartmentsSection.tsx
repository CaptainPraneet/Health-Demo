import { motion } from "framer-motion";
import { 
  Heart, 
  Brain, 
  Stethoscope, 
  Baby, 
  Bone, 
  Eye,
  Pill,
  Activity
} from "lucide-react";

const departments = [
  { icon: Heart, name: "Cardiology", doctors: 8, color: "bg-red-500" },
  { icon: Brain, name: "Neurology", doctors: 6, color: "bg-violet-500" },
  { icon: Stethoscope, name: "General Medicine", doctors: 12, color: "bg-primary" },
  { icon: Baby, name: "Pediatrics", doctors: 7, color: "bg-pink-500" },
  { icon: Bone, name: "Orthopedics", doctors: 5, color: "bg-amber-500" },
  { icon: Eye, name: "Ophthalmology", doctors: 4, color: "bg-cyan-500" },
  { icon: Pill, name: "Pharmacy", doctors: 6, color: "bg-green-500" },
  { icon: Activity, name: "Diagnostics", doctors: 8, color: "bg-blue-500" },
];

const DepartmentsSection = () => {
  return (
    <section id="departments" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Departments
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Specialized Medical Departments
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our hospital houses numerous specialized departments, 
            each staffed with expert physicians dedicated to your care.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 text-center cursor-pointer group"
            >
              <div className={`w-14 h-14 rounded-2xl ${dept.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <dept.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold mb-1">{dept.name}</h3>
              <p className="text-sm text-muted-foreground">{dept.doctors} Doctors</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DepartmentsSection;
