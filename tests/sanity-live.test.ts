import {describe,expect,it} from 'vitest';
import {getProjects,getStack} from '@/lib/content';

// Reads the real dataset. Opt-in, so the default suite never needs the network: CHECK_SANITY=1 npm test
describe.runIf(process.env.CHECK_SANITY==='1')('live Sanity content',()=>{
  it('maps every published project and stack group in both languages',async()=>{
    for(const locale of ['fr','en'] as const){
      const [projects,stack]=await Promise.all([getProjects(locale),getStack(locale)]);
      expect(projects.length).toBeGreaterThan(0);
      expect(new Set(projects.map(project=>project.preview)).size).toBe(projects.length);
      expect(stack.flatMap(group=>group.technologies).length).toBeGreaterThan(0);
    }
  },30000);
});
