import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import PlayCircleRoundedIcon from "@mui/icons-material/PlayCircleRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import Image from "next/image";
import productPreview from "../public/launchkit-product.png";
import {
  bonuses,
  featuredTestimonials,
  modules,
  outcomes,
  testimonials,
} from "./landing-content";
import { ThemeModeToggle } from "./theme-mode-toggle";

const navItems = [
  { label: "Método", href: "#metodo" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Oferta", href: "#oferta" },
] as const;

const sectionSx = {
  py: { xs: 7, md: 12 },
} as const;

export default function Home() {
  return (
    <Box component="main" id="top">
      <AppBar
        component="header"
        color="transparent"
        elevation={0}
        position="sticky"
        sx={{
          bgcolor: "var(--app-header-bg)",
          backdropFilter: "blur(18px)",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 74 }, gap: 2 }}>
            <Box
              component="a"
              href="#top"
              sx={{ alignItems: "center", display: "flex", fontWeight: 900, gap: 1.25 }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  bgcolor: "text.primary",
                  borderRadius: 2,
                  color: "common.white",
                  display: "grid",
                  height: 34,
                  placeItems: "center",
                  width: 34,
                }}
              >
                L
              </Box>
              LaunchKit Pro
            </Box>

            <Box
              component="nav"
              sx={{
                color: "text.secondary",
                display: { xs: "none", md: "flex" },
                flex: 1,
                fontSize: 15,
                fontWeight: 800,
                gap: 3.5,
                justifyContent: "center",
              }}
            >
              {navItems.map((item) => (
                <Box component="a" href={item.href} key={item.href}>
                  {item.label}
                </Box>
              ))}
            </Box>

            <Box sx={{ flex: { xs: 1, md: 0 } }} />
            <ThemeModeToggle />
            <Button color="primary" href="#oferta" variant="contained">
              Quero vender melhor
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      <Container
        component="section"
        maxWidth="xl"
        sx={{
          alignItems: "center",
          display: "grid",
          gap: { xs: 4, md: 8 },
          gridTemplateColumns: { xs: "1fr", lg: "0.9fr 1.1fr" },
          minHeight: { lg: "calc(100vh - 74px)" },
          pb: { xs: 4, md: 5 },
          pt: { xs: 4, md: 10 },
        }}
      >
        <Stack spacing={3} sx={{ maxWidth: 760 }}>
          <Typography color="primary.dark" sx={{ fontWeight: 950 }} variant="overline">
            Produto digital para criadores e especialistas
          </Typography>
          <Typography
            component="h1"
            variant="h1"
            sx={{ fontSize: { xs: "3.05rem", sm: "4.25rem", lg: "6.3rem" } }}
          >
            Venda seu conhecimento com uma oferta que parece inevitável.
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: { xs: 18, md: 21 }, lineHeight: 1.65 }}>
            Um playbook prático para transformar curso, mentoria, e-book ou
            comunidade em uma landing page clara, uma campanha enxuta e uma
            esteira de vendas pronta para rodar.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.75}>
            <Button color="secondary" href="#oferta" size="large" variant="contained">
              Garantir acesso
            </Button>
            <Button href="#metodo" size="large" startIcon={<PlayCircleRoundedIcon />} variant="outlined">
              Ver o método
            </Button>
          </Stack>

          <Grid container spacing={2} sx={{ maxWidth: 600 }}>
            {[
              ["12", "templates editáveis"],
              ["4h", "de aulas objetivas"],
              ["30d", "de plano de campanha"],
            ].map(([value, label]) => (
              <Grid key={label} size={{ xs: 12, sm: 4 }}>
                <Box sx={{ borderLeft: 3, borderColor: "warning.main", pl: 1.75 }}>
                  <Typography sx={{ fontWeight: 950 }} variant="h5">
                    {value}
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    {label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Stack>

        <Box
          aria-label="Prévia do produto digital"
          sx={{
            bgcolor: "background.paper",
            border: 1,
            borderColor: "divider",
            borderRadius: 2,
            boxShadow: "var(--app-raised-shadow)",
            order: { xs: -1, lg: 0 },
            overflow: "hidden",
          }}
        >
          <Image
            alt="Prévia do painel LaunchKit Pro com módulos, calendário e métricas de lançamento"
            priority
            sizes="(max-width: 900px) 92vw, 50vw"
            src={productPreview}
            style={{ height: "auto", width: "100%" }}
          />
        </Box>
      </Container>

      <Box
        component="section"
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          borderTop: 1,
        }}
      >
        <Grid container>
          {outcomes.map((item) => (
            <Grid key={item} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Box
                sx={{
                  bgcolor: "var(--app-soft-band)",
                  borderRight: { lg: 1 },
                  borderColor: "divider",
                  minHeight: 72,
                  p: 3,
                  textAlign: "center",
                }}
              >
                <Typography sx={{ fontWeight: 900 }}>{item}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Container component="section" id="metodo" maxWidth="xl" sx={sectionSx}>
        <Grid container spacing={{ xs: 4, md: 8 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography color="primary.dark" sx={{ fontWeight: 950 }} variant="overline">
              Método enxuto
            </Typography>
            <Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.1rem", md: "3.8rem" }, mt: 1 }}>
              Do rascunho ao checkout sem perder semanas em detalhe que não vende.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Grid container spacing={2.25}>
              {modules.map((module) => (
                <Grid key={module.title} size={{ xs: 12, md: 4 }}>
                  <Card variant="outlined" sx={{ height: "100%", minHeight: 260 }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        aria-hidden="true"
                        sx={{
                          background:
                            "linear-gradient(135deg, var(--mui-palette-primary-main), var(--mui-palette-warning-main))",
                          borderRadius: 999,
                          height: 12,
                          mb: 4.75,
                          width: 46,
                        }}
                      />
                      <Typography component="h3" gutterBottom sx={{ fontWeight: 900 }} variant="h6">
                        {module.title}
                      </Typography>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.58 }}>
                        {module.copy}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>

      <Box
        component="section"
        id="prova"
        sx={{
          ...sectionSx,
          bgcolor: "var(--app-proof-bg)",
          color: "common.white",
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 4, md: 9 }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography color="primary.main" sx={{ fontWeight: 950 }} variant="overline">
                Prova social
              </Typography>
              <Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.1rem", md: "3.8rem" }, mt: 1 }}>
                Criado para quem precisa vender com clareza, não colecionar aulas.
              </Typography>
              <Typography color="#d6ddd9" sx={{ fontSize: { xs: 18, md: 20 }, lineHeight: 1.65, mt: 2 }}>
                O LaunchKit Pro concentra as decisões que realmente movem uma venda:
                promessa, página, campanha, urgência e acompanhamento de métricas.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={2.25}>
                {featuredTestimonials.map((testimonial) => (
                  <Card key={testimonial.name}>
                    <CardContent sx={{ p: 3.5 }}>
                      <Typography color="text.secondary" component="blockquote" sx={{ lineHeight: 1.58, m: 0 }}>
                        “{testimonial.quote}”
                      </Typography>
                      <Stack sx={{ mt: 3 }}>
                        <Typography sx={{ fontWeight: 900 }}>{testimonial.name}</Typography>
                        <Typography color="text.secondary">{testimonial.role}</Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container component="section" id="depoimentos" maxWidth="xl" sx={sectionSx}>
        <Stack spacing={1.5} sx={{ alignItems: { xs: "flex-start", md: "center" }, mb: 5, textAlign: { xs: "left", md: "center" } }}>
          <Chip color="primary" icon={<StarRoundedIcon />} label="Depoimentos" variant="outlined" />
          <Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "4rem" }, maxWidth: 900 }}>
            Histórias reais de quem trocou improviso por processo.
          </Typography>
        </Stack>
        <Grid container spacing={2.25}>
          {testimonials.map((testimonial) => (
            <Grid key={testimonial.name} size={{ xs: 12, md: 4 }}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardContent sx={{ p: 3.25 }}>
                  <Stack spacing={2.5}>
                    <Chip color="warning" icon={<InsightsRoundedIcon />} label={testimonial.metric} sx={{ alignSelf: "flex-start" }} />
                    <Typography color="text.secondary" component="blockquote" sx={{ lineHeight: 1.65, m: 0 }}>
                      “{testimonial.quote}”
                    </Typography>
                    <Divider />
                    <Box>
                      <Typography sx={{ fontWeight: 900 }}>{testimonial.name}</Typography>
                      <Typography color="text.secondary">{testimonial.role}</Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container component="section" id="oferta" maxWidth="xl" sx={sectionSx}>
        <Grid container spacing={{ xs: 4, md: 10 }} sx={{ alignItems: "center" }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography color="primary.dark" sx={{ fontWeight: 950 }} variant="overline">
              Acesso imediato
            </Typography>
            <Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.4rem", md: "4.2rem" }, mt: 1 }}>
              LaunchKit Pro
            </Typography>
            <Typography color="text.secondary" sx={{ fontSize: { xs: 18, md: 21 }, lineHeight: 1.65, maxWidth: 760, mt: 2 }}>
              Curso, templates, planilhas e exemplos para publicar uma página de
              venda profissional e lançar seu produto digital com mais confiança.
            </Typography>
            <Grid container spacing={1.5} sx={{ mt: 3 }}>
              {bonuses.map((bonus) => (
                <Grid key={bonus} size={{ xs: 12, sm: 6 }}>
                  <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                    <CheckCircleRoundedIcon color="primary" fontSize="small" />
                    <Typography sx={{ fontWeight: 850 }}>{bonus}</Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card
              sx={{
                boxShadow: "var(--app-raised-shadow)",
              }}
            >
              <CardContent sx={{ p: { xs: 3.25, md: 5 } }}>
                <Typography color="primary.dark" sx={{ fontWeight: 950 }}>
                  Oferta de lançamento
                </Typography>
                <Typography sx={{ fontSize: { xs: "3.6rem", md: "5.6rem" }, fontWeight: 950, lineHeight: 1, mt: 1 }}>
                  R$ 497
                </Typography>
                <Typography color="text.secondary">ou 12x de R$ 49,90</Typography>
                <Button
                  color="secondary"
                  fullWidth
                  href="mailto:vendas@launchkitpro.com?subject=Quero%20o%20LaunchKit%20Pro"
                  size="large"
                  sx={{ mt: 3.5 }}
                  variant="contained"
                >
                  Comprar agora
                </Button>
                <Typography color="text.secondary" sx={{ mt: 1.75 }}>
                  1 mês de garantia incondicional.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", py: 3 }}>
        <Container maxWidth="xl">
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ justifyContent: "space-between" }}>
            <Typography sx={{ fontWeight: 900 }}>LaunchKit Pro</Typography>
            <Typography color="text.secondary" component="a" href="mailto:vendas@launchkitpro.com">
              vendas@launchkitpro.com
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
