import {
  Anchor,
  Building2,
  Container,
  Forklift,
  HardHat,
  LifeBuoy,
  Settings,
  Truck,
  Wrench
} from 'lucide-react'

export const services = [
  { icon: Truck, title: 'تأجير رافعات متنقلة', description: 'رافعات قوية للمواقع الإنشائية والرفع داخل المدن والمصانع.', capacity: 'من 25 إلى 500 طن' },
  { icon: Building2, title: 'رافعات الأبراج', description: 'حلول رفع ثابتة للمباني والمشاريع المرتفعة بمختلف أحجامها.', capacity: 'ارتفاع حتى 80 متر' },
  { icon: Forklift, title: 'رافعات شوكية', description: 'تحميل ونقل آمن للبضائع داخل المستودعات والمواقع الصناعية.', capacity: 'من 2 إلى 16 طن' },
  { icon: Anchor, title: 'رافعات سلة', description: 'وصول آمن للأعمال المرتفعة، الصيانة، الإنارة والواجهات.', capacity: 'ارتفاع حتى 35 متر' },
  { icon: Container, title: 'نقل وتركيب المعدات الثقيلة', description: 'نقل وتجهيز المعدات من موقع إلى آخر مع فريق متخصص.', capacity: 'خدمة متكاملة' },
  { icon: HardHat, title: 'رفع الهياكل والخرسانة', description: 'تنفيذ دقيق لرفع وتركيب الهياكل الحديدية والخرسانة الجاهزة.', capacity: 'حسب طبيعة المشروع' },
  { icon: Wrench, title: 'الصيانة والفحص والسلامة', description: 'فحوص دورية وتجهيزات سلامة تحافظ على جاهزية المعدات.', capacity: 'باقات للمواقع' },
  { icon: LifeBuoy, title: 'تأجير مع مشغّل معتمد', description: 'مشغّلون خبراء يلتزمون بخطة الرفع وإجراءات الموقع.', capacity: 'متاح 24/7' }
]

export const fleet = [
  { image: '/images/crane-green.jpg', name: 'رافعة متنقلة ثقيلة', capacity: 'قدرة رفع عالية للمشاريع الكبيرة', tag: 'الأكثر طلبًا' },
  { image: '/images/crane-blue.jpg', name: 'رافعة هيدروليكية', capacity: 'مناسبة للمصانع والمواقع المغلقة', tag: 'جاهزة للعمل' },
  { image: '/images/company-card.jpg', name: 'معدات نقل ورفع', capacity: 'تغطية متنوعة لأعمال الرفع والنقل', tag: 'أسطول متكامل' }
]
