import { Bold, CalendarDays, Italic, Search, Underline } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AspectRatio,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  Kbd,
  Label,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@meridian/ui";

function Demo({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="type-code">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">{children}</CardContent>
    </Card>
  );
}

export function CatalogPage() {
  const { t } = useTranslation();
  const [otp, setOtp] = useState("");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [query, setQuery] = useState("");

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1>{t("catalog.title")}</h1>
          <p className="mt-1 text-muted-foreground">{t("catalog.subtitle")}</p>
        </div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("catalog.search")}
          className="md:max-w-xs"
        />
      </header>

      <Tabs defaultValue="display">
        <TabsList className="flex h-auto w-full flex-wrap justify-start">
          <TabsTrigger value="display">{t("catalog.display")}</TabsTrigger>
          <TabsTrigger value="forms">{t("catalog.forms")}</TabsTrigger>
          <TabsTrigger value="overlays">{t("catalog.overlays")}</TabsTrigger>
          <TabsTrigger value="structure">{t("catalog.structure")}</TabsTrigger>
        </TabsList>

        <TabsContent value="display" className="mt-4 grid gap-4 md:grid-cols-2">
          <Demo title="button.tsx">
            <div className="flex flex-wrap gap-2">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Danger</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button size="sm">Small</Button>
            </div>
          </Demo>
          <Demo title="alert.tsx">
            <Alert>
              <AlertTitle>Deploy complete</AlertTitle>
              <AlertDescription>web@dpl_8f2a is live in production.</AlertDescription>
            </Alert>
          </Demo>
          <Demo title="aspect-ratio.tsx">
            <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg bg-muted">
              <div className="flex size-full items-center justify-center type-code text-muted-foreground">
                16:9
              </div>
            </AspectRatio>
          </Demo>
          <Demo title="avatar.tsx / badge.tsx">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://api.dicebear.com/9.x/initials/svg?seed=MC" alt="" />
                <AvatarFallback>MC</AvatarFallback>
              </Avatar>
              <Badge>Active</Badge>
              <Badge variant="outline">v0.1</Badge>
              <Badge variant="success">Ready</Badge>
            </div>
          </Demo>
          <Demo title="breadcrumb.tsx">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Components</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Demo>
          <Demo title="empty.tsx / item.tsx / kbd.tsx">
            <Empty className="py-6">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Search />
                </EmptyMedia>
                <EmptyTitle>No results</EmptyTitle>
                <EmptyDescription>Try another query. Shortcut:</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Kbd>⌘K</Kbd>
              </EmptyContent>
            </Empty>
            <Item variant="outline">
              <ItemMedia>
                <Badge variant="secondary">UI</Badge>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Design tokens</ItemTitle>
                <ItemDescription>Semantic color variables, not raw hex.</ItemDescription>
              </ItemContent>
            </Item>
          </Demo>
          <Demo title="label.tsx / separator.tsx / skeleton.tsx / spinner.tsx">
            <Label>Workspace name</Label>
            <Separator />
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-32" />
              <Spinner />
            </div>
          </Demo>
        </TabsContent>

        <TabsContent value="forms" className="mt-4 grid gap-4 md:grid-cols-2">
          <Demo title="input.tsx / textarea.tsx / input-group.tsx">
            <Input placeholder="Organization name" />
            <InputGroup>
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
              <InputGroupInput placeholder="Filter members" />
            </InputGroup>
            <Textarea placeholder="Release notes" rows={3} />
          </Demo>
          <Demo title="checkbox / radio / switch / slider">
            <div className="flex items-center gap-2">
              <Checkbox id="c1" defaultChecked />
              <Label htmlFor="c1">Email digest</Label>
            </div>
            <RadioGroup defaultValue="prod" className="flex gap-4">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="prod" id="r1" />
                <Label htmlFor="r1">Production</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="stg" id="r2" />
                <Label htmlFor="r2">Staging</Label>
              </div>
            </RadioGroup>
            <div className="flex items-center gap-2">
              <Switch id="s1" defaultChecked />
              <Label htmlFor="s1">Audit log</Label>
            </div>
            <Slider defaultValue={[42]} max={100} />
          </Demo>
          <Demo title="select.tsx / button-group.tsx / toggle">
            <Select defaultValue="us-west">
              <SelectTrigger>
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="us-west">us-west-2</SelectItem>
                <SelectItem value="eu">eu-central-1</SelectItem>
              </SelectContent>
            </Select>
            <ButtonGroup>
              <Button variant="outline">JSON</Button>
              <Button variant="outline">YAML</Button>
            </ButtonGroup>
            <ToggleGroup type="multiple">
              <ToggleGroupItem value="b" aria-label="Bold">
                <Bold />
              </ToggleGroupItem>
              <ToggleGroupItem value="i" aria-label="Italic">
                <Italic />
              </ToggleGroupItem>
              <ToggleGroupItem value="u" aria-label="Underline">
                <Underline />
              </ToggleGroupItem>
            </ToggleGroup>
            <Toggle aria-label="Calendar" variant="outline">
              <CalendarDays />
            </Toggle>
          </Demo>
          <Demo title="calendar.tsx / input-otp.tsx / field.tsx">
            <Calendar mode="single" selected={date} onSelect={setDate} />
            <FieldGroup>
              <Field>
                <FieldLabel>One-time code</FieldLabel>
                <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                <FieldDescription>Six digits from the authenticator.</FieldDescription>
              </Field>
            </FieldGroup>
          </Demo>
        </TabsContent>

        <TabsContent value="overlays" className="mt-4 grid gap-4 md:grid-cols-2">
          <Demo title="dialog / alert-dialog / sheet / drawer">
            <div className="flex flex-wrap gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Rename workspace</DialogTitle>
                    <DialogDescription>This updates billing and DNS labels.</DialogDescription>
                  </DialogHeader>
                  <Input defaultValue="Meridian" />
                  <DialogFooter>
                    <Button>Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">Delete</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete environment?</AlertDialogTitle>
                    <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Confirm</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Sheet</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Inspector</SheetTitle>
                    <SheetDescription>Side panel for details.</SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
              <Drawer>
                <DrawerTrigger asChild>
                  <Button variant="outline">Drawer</Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Quick capture</DrawerTitle>
                    <DrawerDescription>Slides up from the edge.</DrawerDescription>
                  </DrawerHeader>
                </DrawerContent>
              </Drawer>
            </div>
          </Demo>
          <Demo title="dropdown / popover / hover-card / tooltip">
            <div className="flex flex-wrap gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Menu</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem>Archive</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">Popover</Button>
                </PopoverTrigger>
                <PopoverContent>Filter by environment or owner.</PopoverContent>
              </Popover>
              <HoverCard>
                <HoverCardTrigger asChild>
                  <Button variant="ghost">Hover</Button>
                </HoverCardTrigger>
                <HoverCardContent>Maya Chen · Staff engineer · SF</HoverCardContent>
              </HoverCard>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="icon" variant="outline">
                    <Search />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Search workspace</TooltipContent>
              </Tooltip>
            </div>
          </Demo>
          <Demo title="command.tsx / sonner.tsx">
            <Command className="rounded-xl border">
              <CommandInput placeholder="Type a command" />
              <CommandList>
                <CommandEmpty>No results</CommandEmpty>
                <CommandGroup heading="Pages">
                  <CommandItem>Dashboard</CommandItem>
                  <CommandItem>Team</CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
            <Button variant="secondary" onClick={() => toast("Deploy queued")}>
              Toast
            </Button>
          </Demo>
          <Demo title="context-menu / menubar / navigation-menu">
            <ContextMenu>
              <ContextMenuTrigger className="flex h-20 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
                Right click
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem>Inspect</ContextMenuItem>
                <ContextMenuItem>Copy path</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>New window</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>Edit</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>Find</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Product</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <NavigationMenuLink className="w-48">
                      Console, APIs, and the UI kit share one token layer.
                    </NavigationMenuLink>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </Demo>
        </TabsContent>

        <TabsContent value="structure" className="mt-4 grid gap-4 md:grid-cols-2">
          <Demo title="accordion.tsx / collapsible.tsx">
            <Accordion type="single" collapsible>
              <AccordionItem value="a">
                <AccordionTrigger>Why a monorepo?</AccordionTrigger>
                <AccordionContent>
                  Shared types, one design system, independent deployables.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="b">
                <AccordionTrigger>Where do tokens live?</AccordionTrigger>
                <AccordionContent>CSS variables on the root, mapped in Tailwind.</AccordionContent>
              </AccordionItem>
            </Accordion>
            <Collapsible>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  Toggle notes
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="text-sm text-muted-foreground">
                Collapsible is a single panel; accordion is many.
              </CollapsibleContent>
            </Collapsible>
          </Demo>
          <Demo title="carousel.tsx / progress.tsx / pagination.tsx">
            <Carousel className="mx-8">
              <CarouselContent>
                {["Alpha", "Beta", "GA"].map((slide) => (
                  <CarouselItem key={slide}>
                    <div className="flex h-24 items-center justify-center rounded-xl bg-muted font-medium">
                      {slide}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
            <Progress value={72} />
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive>
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </Demo>
          <Demo title="resizable.tsx / scroll-area.tsx">
            <ResizablePanelGroup orientation="horizontal" className="min-h-32 rounded-xl border">
              <ResizablePanel defaultSize={50}>
                <div className="flex h-full items-center justify-center text-sm">Editor</div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50}>
                <div className="flex h-full items-center justify-center text-sm">Preview</div>
              </ResizablePanel>
            </ResizablePanelGroup>
            <ScrollArea className="h-24 rounded-lg border p-3">
              <p className="text-sm text-muted-foreground">
                Scrollable panel for long trees, logs, and menus. The starter uses this in dense
                side surfaces so the page itself stays calm.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Additional lines keep the overflow honest.
              </p>
            </ScrollArea>
          </Demo>
          <Demo title="table.tsx / tabs.tsx / sidebar.tsx">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Package</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="type-code">@meridian/ui</TableCell>
                  <TableCell>Primitives</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="type-code">@meridian/shared</TableCell>
                  <TableCell>Theme + i18n</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <p className="text-xs text-muted-foreground">
              Sidebar is the console chrome — collapse it from the header trigger.
            </p>
          </Demo>
        </TabsContent>
      </Tabs>
      {query ? (
        <p className="text-xs text-muted-foreground">Filter is visual only in this starter — use the category tabs.</p>
      ) : null}
    </div>
  );
}
