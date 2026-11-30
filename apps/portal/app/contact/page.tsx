"use client";

import { PUBLIC_API_URL } from "@lapsi/shared/config";

import { Form, FormElement } from "@lapsi/ui/blocks/form/form";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import { GalleryVerticalEnd } from "lucide-react";
import { useForm } from "react-hook-form";

const carouselImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1200&h=400&fit=crop",
    alt: "संगठनको मुख्य कार्यालय",
    title: "हाम्रो मुख्य कार्यालय",
    description: "काठमाडौंमा स्थित हाम्रो आधुनिक कार्यालय भवन",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&h=400&fit=crop",
    alt: "सामुदायिक सेवा कार्यक्रम",
    title: "सामुदायिक सेवा",
    description: "समुदायमा पुर्याइने हाम्रा विभिन्न सेवा कार्यक्रमहरू",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&h=400&fit=crop",
    alt: "टोली बैठक",
    title: "हाम्रो टोली",
    description: "समर्पित पेशेवरहरूको हाम्रो अनुभवी टोली",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=1200&h=400&fit=crop",
    alt: "पुरस्कार समारोह",
    title: "उपलब्धिहरू",
    description: "समुदायिक सेवामा हाम्रो योगदानका लागि प्राप्त पुरस्कारहरू",
  },
];
const organizationStructure = [
  {
    position: "अध्यक्ष",
    positionEnglish: "Chairperson",
    name: "श्री नारायण प्रसाद खड्का",
    nameEnglish: "Mr. Narayan Prasad Khadka",
    experience: "२० वर्षको अनुभव",
    experienceEnglish: "20 years experience",
  },
  {
    position: "उपाध्यक्ष",
    positionEnglish: "Vice Chairperson",
    name: "श्रीमती सरस्वती शर्मा",
    nameEnglish: "Mrs. Saraswati Sharma",
    experience: "१५ वर्षको अनुभव",
    experienceEnglish: "15 years experience",
  },
  {
    position: "कार्यकारी निर्देशक",
    positionEnglish: "Executive Director",
    name: "श्री बिष्णु प्रसाद तामाङ",
    nameEnglish: "Mr. Bishnu Prasad Tamang",
    experience: "१२ वर्षको अनुभव",
    experienceEnglish: "12 years experience",
  },
  {
    position: "सचिव",
    positionEnglish: "Secretary",
    name: "श्री कमल बहादुर थापा",
    nameEnglish: "Mr. Kamal Bahadur Thapa",
    experience: "१० वर्षको अनुभव",
    experienceEnglish: "10 years experience",
  },
  {
    position: "कोषाध्यक्ष",
    positionEnglish: "Treasurer",
    name: "श्रीमती लक्ष्मी देवी पन्त",
    nameEnglish: "Mrs. Laxmi Devi Pant",
    experience: "८ वर्षको अनुभव",
    experienceEnglish: "8 years experience",
  },
];

export default function ContactPage() {
  const fetchOrganizationData = async (endpoint: string) => {
    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/v1/public/Organization/${endpoint}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint}`);
      }
      return response.json();
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
      return null;
    }
  };
  const form = useForm<any>({
    // resolver: zodResolver(),
    defaultValues: {
      conf_cc: "bhusan.ghimire1993@gmail.com",
      conf_emailto: "rock.team.381@gmail.com",
      conf_subject: "Aviyaan [Contact Us Page]",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: any) => {
    console.log("submit form", data);

    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/v1/mail/SendPublicMail/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (response.ok) {
        alert("Your message has been sent successfully!");
        form.reset();
      } else {
        const error = await response.json();
        console.error("Error response:", error);
        alert("Something went wrong while sending the message.");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Failed to connect to the server.");
    }
  };

  return (
    <>
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 md:p-10 dark:bg-[#121828]">
        <div className="w-full max-w-sm">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-2">
              <a
                href="#"
                className="flex flex-col items-center gap-2 font-medium"
              >
                <div className="flex size-8 items-center justify-center rounded-md">
                  <GalleryVerticalEnd className="size-6" />
                </div>
                <span className="sr-only">Kalankash</span>
              </a>
              <h1 className="text-xl font-bold">हामीसँग सम्पर्क गर्नुहोस्</h1>
              <p className="text-center text-sm text-muted-foreground">
                हामीलाई सन्देश छोड्नुहोस्, हामी चाँडै तपाईंलाई फिर्ता सम्पर्क
                गर्नेछौँ
              </p>
            </div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormElement name="fullname" label="पुरा नाम" required>
                  <Input
                    type="text"
                    placeholder="पूरा नाम लेख्नुहोस्"
                    autoComplete="fullname"
                    disabled={false}
                  />
                </FormElement>
                <FormElement name="email" label="इमेल" required>
                  <Input
                    type="email"
                    placeholder="तपाईंको इमेल ठेगाना लेख्नुहोस्"
                    disabled={false}
                  />
                </FormElement>

                <FormElement name="mobileNo" label="मोबाइल नं" required>
                  <Input
                    type="text"
                    placeholder="तपाईंको मोबाइल नम्बर लेख्नुहोस्"
                    disabled={false}
                  />
                </FormElement>
                <FormElement name="address" label="ठेगाना" required>
                  <Input
                    type="text"
                    placeholder="तपाईंको ठेगाना लेख्नुहोस्।"
                    disabled={false}
                  />
                </FormElement>
                <FormElement name="message" label="सन्देश" required>
                  <Input
                    type="text"
                    placeholder="यहाँ तपाईंको सन्देश लेख्नुहोस्"
                    disabled={false}
                  />
                </FormElement>

                <Button type="submit" className="w-full" disabled={false}>
                  सन्देश पठाउनुहोस्
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
}
