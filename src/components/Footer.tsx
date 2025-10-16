import { useTranslation } from "react-i18next";

export const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg gradient-primary shadow-card flex items-center justify-center">
              <span className="text-white font-bold text-sm">eT</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {t('footer.poweredBy')}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            © {currentYear} eT'sAi. {t('footer.rights')}
          </div>
        </div>
      </div>
    </footer>
  );
};
