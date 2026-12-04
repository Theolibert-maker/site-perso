import CVEntry from "@/components/CVEntry";
import Section from "@/components/Section";
import SkillRow from "@/components/SkillRow";

export default function Page() {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-6 text-[#1e1e1e] sm:p-10">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Théo Libert</h1>
        <p className="mt-1 text-[#2f4a3a]">ADJ COC – RMA, Promotion 66II</p>
        <p className="mt-1 text-sm text-[#555555]">
          Brussels, Belgium ·{" "}
          <a href="mailto:theo.libert@icloud.com" className="underline">
            theo.libert@icloud.com
          </a>
        </p>
      </header>

      <Section title="Education">
        <CVEntry
          date="2024 – 2029"
          title="Industrial Engineering – Electronics, ECAM Brussels"
        >
          <li>Now in 3rd bachelor (3BE), Master&apos;s expected in 2029</li>
          <li>
            Courses: electrical circuits, measurements and sensors,
            microcontrollers, thermodynamics, statistics, Python
          </li>
        </CVEntry>
        <CVEntry
          date="2024 – now"
          title="Officer Cadet, Royal Military Academy – Promotion 66II"
        >
          <li>Branch: Artillery</li>
        </CVEntry>
        <CVEntry
          date="2018 – 2024"
          title="Institut Saint-Laurent, Marche-en-Famenne"
        >
          <li>Maths (8h) and sciences (6h), Dutch immersion</li>
        </CVEntry>
      </Section>

      <Section title="Military">
        <ul className="list-disc pl-5">
          <li>German Sports Badge (Deutsches Sportabzeichen) – Gold</li>
          <li>Shooting with German weapons: G36 and P8</li>
          <li>Basic military training at the RMA</li>
          <li>
            Introductory Battle Damage Repair (BDR) course – Belgian Defence
          </li>
        </ul>
      </Section>

      <Section title="Experience">
        <CVEntry date="3 years" title="Scout leader">
          <li>
            In charge of a group of young people: planning weekly activities and
            camps, organising the team of leaders
          </li>
        </CVEntry>
        <CVEntry
          date="2 years"
          title="Sales advisor – student job during secondary school"
        >
          <li>Advising customers and working in a team</li>
        </CVEntry>
      </Section>

      <Section title="Projects">
        <CVEntry
          date="School"
          title="Black Pearl – BBD flanger (analogue guitar effect)"
        >
          <li>
            Pedal that mixes the guitar signal with a slightly delayed copy; an
            LFO sweeps the delay to create the flanging effect
          </li>
          <li>
            MN3007 bucket-brigade delay chip clocked by a VCO; op-amp buffer,
            mixer and filter
          </li>
          <li>
            Schematic (2 sheets, 82 parts) and routed PCB (115 × 85 mm) in
            Altium, to ECAM rules
          </li>
        </CVEntry>
        <CVEntry date="School" title="Embedded systems (PIC18F46K22, Arduino)">
          <li>
            PIC programmed in C (MPLAB X): push buttons, LEDs, PWM to control
            brightness
          </li>
          <li>
            Arduino: LCD interface over I2C, push buttons with software
            debouncing (C/C++)
          </li>
        </CVEntry>
        <CVEntry date="Personal" title="BluPi BE – emergency vehicle detector">
          <li>
            Detects nearby emergency vehicles from their radio activity, without
            decoding any content
          </li>
          <li>
            RPi 5 + RTL-SDR scans the ASTRID/TETRA band (380–400 MHz), measuring
            power
          </li>
          <li>
            Python converts signal strength into distance levels (far /
            approaching / close), shown live
          </li>
        </CVEntry>
        <CVEntry
          date="Personal"
          title="DJ-IA – audio signal analysis (in progress)"
        >
          <li>
            Python tool that identifies which tracks are played in a recorded DJ
            mix, and when
          </li>
          <li>Audio decoding with FFmpeg, signal analysis with Librosa</li>
        </CVEntry>
      </Section>

      <Section title="Skills">
        <SkillRow label="Electronics">
          Circuits, measurements and sensors, microcontrollers (PIC, Arduino),
          SDR
        </SkillRow>
        <SkillRow label="Design">
          AutoCAD – technical drawing and part dimensioning (full training),
          Altium Designer – PCB (basic training), KiCad
        </SkillRow>
        <SkillRow label="IT">
          Python, C (PIC), Linux / Raspberry Pi, Excel / Office, LaTeX
        </SkillRow>
        <SkillRow label="Languages">
          French (native), Dutch (C1, 13 years of immersion schooling), English
          (B2/C1)
        </SkillRow>
      </Section>

      <Section title="Sports">
        <p>CrossFit, running, tennis</p>
      </Section>
    </article>
  );
}