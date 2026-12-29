/* eslint-disable */
/* global WebImporter */

import breadcrumbToolsParser from './parsers/breadcrumb-tools.js';
import columnsTitleBarParser from './parsers/columns-title-bar.js';
import pageFeedbackParser from './parsers/page-feedback.js';
import detailSummaryParser from './parsers/detail-summary.js';
import cardsListingParser from './parsers/cards-listing.js';
import tabsProductParser from './parsers/tabs-product.js';
import serviceRatingParser from './parsers/service-rating.js';
import serviceDetailParser from './parsers/service-detail.js';
import cleanupTransformer from './transformers/hrdf-cleanup.js';
import sectionsTransformer from './transformers/hrdf-sections.js';

const PAGE_TEMPLATE = {
  "name": "service-page",
  "urls": [
    "https://www.hrdf.org.sa/about/e-participation/co-creation/",
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/",
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/",
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/",
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/",
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/",
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/",
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/",
    "https://www.hrdf.org.sa/about/e-participation/open-data/data-events/",
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/",
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/",
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/",
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/",
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/",
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/",
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/",
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/",
    "https://www.hrdf.org.sa/en/about/e-participation/open-data/data-events/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/",
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/",
    "https://www.hrdf.org.sa/en/visitor-permission/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/",
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/",
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/",
    "https://www.hrdf.org.sa/visitor-permission/"
  ],
  "description": "Program or service page: title bar with a get-the-service button over long default content, page feedback",
  "blocks": [
    {
      "name": "breadcrumb-tools",
      "instances": [
        "main.inner-page > div.title-section"
      ],
      "pageInstances": {
        "https://www.hrdf.org.sa/about/e-participation/co-creation/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/open-data/data-events/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/open-data/data-events/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/en/visitor-permission/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
          "body > main > div.title-section"
        ],
        "https://www.hrdf.org.sa/visitor-permission/": [
          "body > main > div.title-section"
        ]
      }
    },
    {
      "name": "columns-title-bar",
      "instances": [
        "#page-content-div > div.programe-details.programes > div > div > div.details-header"
      ],
      "pageInstances": {
        "https://www.hrdf.org.sa/about/e-participation/co-creation/": [
          "#page-content-div > div.page-content > div > div"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/": [
          "#page-content-div > div.page-content > div > div"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
          "body > main > div.title-section > div > div > div > div"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
        ]
      }
    },
    {
      "name": "page-feedback",
      "instances": [
        "main.inner-page > div.wrapper > div.feedback-section",
        "main.inner-page > div.wrapper > div.last-editwith-border"
      ],
      "pageInstances": {
        "https://www.hrdf.org.sa/about/e-participation/co-creation/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/about/e-participation/open-data/data-events/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
          "#page-content-div > div.consulting-details > div.section-header.mb-4",
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/open-data/data-events/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/en/visitor-permission/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ],
        "https://www.hrdf.org.sa/visitor-permission/": [
          "body > main > div.wrapper > div.last-editwith-border",
          "body > main > div.wrapper > div.feedback-section"
        ]
      }
    },
    {
      "name": "detail-summary",
      "instances": [
        "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
      ],
      "pageInstances": {
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ]
      }
    },
    {
      "name": "cards-listing",
      "instances": [
        "#page-content-div > div.program-products > div.program-slider"
      ],
      "pageInstances": {
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "#swiper-wrapper-c6183a1b110811011a"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "#swiper-wrapper-4f3fcf2414ea4474"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "#swiper-wrapper-5239f7797fc3e854"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "#swiper-wrapper-910f37c14f9251f5c"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "#swiper-wrapper-1dbcdbaaaefc107d"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "#swiper-wrapper-12b6975d33d88b10f"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "#swiper-wrapper-7df1b224ca7e6dcd"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "#swiper-wrapper-dffbc5259b8ff84f"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "#swiper-wrapper-54cf2b08ec6d4110d"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "#swiper-wrapper-351e02e63db05aa0"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "#swiper-wrapper-d54fee8c4b1c8cb3"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "#swiper-wrapper-bc2d1fb10072b21d1"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
          "#swiper-wrapper-8642c589e6c105d4e"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-c9224f8c51028e729"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "#swiper-wrapper-11022755297b34c0f"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)",
          "#swiper-wrapper-2af93adf733e58103"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)",
          "#swiper-wrapper-5d5963a182596fe4"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-f297da788a69ff52"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
          "#swiper-wrapper-6db76a2f6e21cb47"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "#swiper-wrapper-dbb58e82d877b405"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "#swiper-wrapper-2c7fabfcaeb8756e"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "#swiper-wrapper-18a3da1e7dc11f7d"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "#swiper-wrapper-e54b879aa0ab9bda"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "#swiper-wrapper-1aba6fc538fca179"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "#swiper-wrapper-2ea98243f3442a6a"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "#swiper-wrapper-51012910dd766cd3ed"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "#swiper-wrapper-432aef164f3eea5a"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "#swiper-wrapper-7f3cd756dee4edc2"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "#swiper-wrapper-8e5c57b2aedfddf2"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "#swiper-wrapper-73fdc9ecf1859acc"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "#swiper-wrapper-4b82e7b5f5d6a1dd"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "#swiper-wrapper-65c4ca7fc5963789"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "#swiper-wrapper-6c9bef13d9fb3a0d"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "#swiper-wrapper-6b1aab6e94773265"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
          "#swiper-wrapper-ec4b4049d57c310fe"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-44d4d39c72510aa85"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "#swiper-wrapper-91107a7609f100bad10"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)",
          "#swiper-wrapper-4e23db1dd7c4dda2"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-68d21109fda2f9f97"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
          "#swiper-wrapper-1a9a699e9c8ffefb"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
          "#swiper-wrapper-5a10e690193ff196a"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "#swiper-wrapper-8cc9b41a51e297aa"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "#swiper-wrapper-b58d034f97c7e9fb"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "#swiper-wrapper-12198c77d4adce7f"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "#swiper-wrapper-5f50ffb6e14dd05f"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "#swiper-wrapper-2e10add10e029a610e8"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "#swiper-wrapper-67a108e761dc2119"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "#swiper-wrapper-b469ecd44aea4ba8"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "#swiper-wrapper-e45a9eb30c89c1e2"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "#swiper-wrapper-1792cf4c9fe740ee"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "#swiper-wrapper-3bb93ec10e4c97d12"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "#swiper-wrapper-f528702d83eb7ccb"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "#swiper-wrapper-7e3fee0f8bebe533"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
          "#swiper-wrapper-d36a5349ed9e55e7"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-c7f6af6e23f5aac4"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "#swiper-wrapper-1d4ee263810c34c40"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-833a73c3db4fe66c"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)",
          "#swiper-wrapper-4efe10436a598637f"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-ef7c987c758dc9a3"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
          "#swiper-wrapper-6c30af1086c5045f3"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "#swiper-wrapper-e88ff882d148eedc"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "#swiper-wrapper-1a2b7416eb05a8c5"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "#swiper-wrapper-31058e5eeefb25a4d"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "#swiper-wrapper-9c478d41a423c66e"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "#swiper-wrapper-f266b30364775aaa"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "#swiper-wrapper-7964716473a100965"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "#swiper-wrapper-c264fd2bf85d23f5"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "#swiper-wrapper-323193cbcbc6fa88"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "#swiper-wrapper-ed912beceda1d769"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "#swiper-wrapper-03c3c2ea0dfdba85"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "#swiper-wrapper-f892b4410ecdd4bf6"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "#swiper-wrapper-6e29eb3ce2495326"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "#swiper-wrapper-2f3fab44f7fef94f"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "#swiper-wrapper-b63228e710be3dc11"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "#swiper-wrapper-c10f910b5c6b534e12"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
          "#swiper-wrapper-5175e51a72b33d35"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-9c1a2b29cebe8fe0"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "#swiper-wrapper-90b10d4ca26a2f663"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
          "#swiper-wrapper-d43623e25d9ad31d"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)",
          "#swiper-wrapper-fbe8e2510a419ea7c"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
          "#swiper-wrapper-83422fc24317042d"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
          "#swiper-wrapper-8101d183d34da6dbc"
        ]
      }
    },
    {
      "name": "tabs-product",
      "instances": [
        "#page-content-div > div.programe-details.programes > div:has(.nav-tabs)"
      ],
      "pageInstances": {
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3) > div > ul"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > ul"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > ul"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(2)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
          "#page-content-div > div.programe-details.programes > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "service-rating",
      "instances": [
        "main.inner-page > div.wrapper > div.rating-section"
      ],
      "pageInstances": {
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
          "body > main > div.wrapper > div.rating-section"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
          "body > main > div.wrapper > div.rating-section"
        ]
      }
    },
    {
      "name": "service-detail",
      "instances": [
        "#page-content-div > div.programe-details:not(.programes)"
      ],
      "pageInstances": {
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
          "#page-content-div > div.programe-details"
        ],
        "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
          "#page-content-div > div.programe-details"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "title-bar",
      "name": "Title bar",
      "selector": [
        "main.inner-page > div.title-section"
      ],
      "style": "light-green",
      "blocks": [
        "breadcrumb-tools",
        "columns-title-bar"
      ],
      "defaultContent": []
    },
    {
      "id": "content",
      "name": "Page content",
      "selector": [
        "main.inner-page > div.wrapper"
      ],
      "style": null,
      "blocks": [
        "columns-title-bar",
        "page-feedback",
        "detail-summary",
        "cards-listing",
        "tabs-product",
        "service-rating",
        "service-detail"
      ],
      "defaultContent": [
        "#page-content-div > div.page-content > div > p.section__description",
        "#page-content-div > div.page-content > div > p:nth-child(3)",
        "#page-content-div > div.page-content > div > p:nth-child(4)",
        "#page-content-div > div.program-products > div.container",
        "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > a",
        "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc",
        "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc > div:nth-child(1)",
        "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc > div:nth-child(2)",
        "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc > div:nth-child(3)",
        "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc > div:nth-child(5)",
        "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.tags",
        "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div > div > div > div.d-flex.flex-column.align-items-start.gap-4.mt-auto > a",
        "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div > div > div > div.d-flex.flex-column.align-items-start.gap-4.mt-auto > div",
        "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div > div > div > div.item-card__icon",
        "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div > div > div > h3",
        "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > h2",
        "#page-content-div > div.programe-details.programes > div:nth-child(3) > div > h2",
        "#swiper-wrapper-0a34560107e24a6be > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-0a34560107e24a6be > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-0a34560107e24a6be > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-0a34560107e24a6be > div > div > div.about-card__footer",
        "#swiper-wrapper-1e11f32d181e86e1 > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-1e11f32d181e86e1 > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-1e11f32d181e86e1 > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-1e11f32d181e86e1 > div > div > div.about-card__footer",
        "#swiper-wrapper-39e9ba584108c93be > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-39e9ba584108c93be > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-39e9ba584108c93be > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-39e9ba584108c93be > div > div > div.about-card__footer",
        "#swiper-wrapper-69561ba0bfcba29a > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-69561ba0bfcba29a > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-69561ba0bfcba29a > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-69561ba0bfcba29a > div > div > div.about-card__footer",
        "#swiper-wrapper-7aaa470502bdaca10 > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-7aaa470502bdaca10 > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-7aaa470502bdaca10 > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-7aaa470502bdaca10 > div > div > div.about-card__footer",
        "#swiper-wrapper-8f3f993ebb104fd4f > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-8f3f993ebb104fd4f > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-8f3f993ebb104fd4f > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-8f3f993ebb104fd4f > div > div > div.about-card__footer",
        "#swiper-wrapper-a10ab1615893c10d4b > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-a10ab1615893c10d4b > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-a10ab1615893c10d4b > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-a10ab1615893c10d4b > div > div > div.about-card__footer",
        "#swiper-wrapper-a817596af7fba08e > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-a817596af7fba08e > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-a817596af7fba08e > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-a817596af7fba08e > div > div > div.about-card__footer",
        "#swiper-wrapper-b94a9f3bb1fc6446 > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-b94a9f3bb1fc6446 > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-b94a9f3bb1fc6446 > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-b94a9f3bb1fc6446 > div > div > div.about-card__footer",
        "#swiper-wrapper-c2525d7edccc59f2 > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-c2525d7edccc59f2 > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-c2525d7edccc59f2 > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-c2525d7edccc59f2 > div > div > div.about-card__footer",
        "#swiper-wrapper-de19d95f633ee901 > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-de19d95f633ee901 > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-de19d95f633ee901 > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-de19d95f633ee901 > div > div > div.about-card__footer",
        "#swiper-wrapper-eb1e2f78a729ccc4 > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-eb1e2f78a729ccc4 > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-eb1e2f78a729ccc4 > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-eb1e2f78a729ccc4 > div > div > div.about-card__footer",
        "#swiper-wrapper-f7c651e8705b2b4c > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-f7c651e8705b2b4c > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-f7c651e8705b2b4c > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-f7c651e8705b2b4c > div > div > div.about-card__footer",
        "#swiper-wrapper-f8a565149e28b510c > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-f8a565149e28b510c > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-f8a565149e28b510c > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-f8a565149e28b510c > div > div > div.about-card__footer",
        "#swiper-wrapper-ff00ac383c735cea > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-ff00ac383c735cea > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-ff00ac383c735cea > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-ff00ac383c735cea > div > div > div.about-card__footer",
        "#swiper-wrapper-ff3b81068a9285101f > div > div > div.about-card__body > div.details-icon",
        "#swiper-wrapper-ff3b81068a9285101f > div > div > div.about-card__body > div.tags.mt-4",
        "#swiper-wrapper-ff3b81068a9285101f > div > div > div.about-card__body > div.title",
        "#swiper-wrapper-ff3b81068a9285101f > div > div > div.about-card__footer"
      ]
    }
  ],
  "pageCleanup": {
    "https://www.hrdf.org.sa/about/e-participation/co-creation/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/about/e-participation/open-data/data-events/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/about/e-participation/open-data/data-events/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/en/visitor-permission/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ],
    "https://www.hrdf.org.sa/visitor-permission/": [
      "#cookies",
      "div.loader.fade-out",
      "div.search-popup",
      "#myModal",
      "#memberModal",
      "#ideaModal",
      "#hrdfAwardsModal",
      "#suppliersComplaintModal",
      "#openDataModal",
      "#dataSharingModal",
      "#myModal_for_callReason",
      "#partnershipRequestModal",
      "div.modalOverlayVidCall",
      "#wit-chat-widget"
    ]
  }
};

const parsers = {
  'breadcrumb-tools': breadcrumbToolsParser,
  'columns-title-bar': columnsTitleBarParser,
  'page-feedback': pageFeedbackParser,
  'detail-summary': detailSummaryParser,
  'cards-listing': cardsListingParser,
  'tabs-product': tabsProductParser,
  'service-rating': serviceRatingParser,
  'service-detail': serviceDetailParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections (hrdf-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [cleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
