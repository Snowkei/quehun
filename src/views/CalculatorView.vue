<template>
  <div class="calculator-view">
    <!-- 头部 -->
    <header class="view-header">
      <h1 class="app-title">麻将计分器</h1>
      <div class="header-actions">
        <button class="icon-btn" @click="showSetting = true" aria-label="设置">
          <span>⚙️</span>
        </button>
        <button class="icon-btn" @click="showInfo = true" aria-label="关于">
          <span>ℹ️</span>
        </button>
      </div>
    </header>

    <!-- 移动端标签页切换 -->
    <div class="mobile-tabs" v-if="isMobile">
      <button 
        class="tab-btn" 
        :class="{ active: activeTab === 'input' }"
        @click="activeTab = 'input'"
      >
        输入牌型
      </button>
      <button 
        class="tab-btn" 
        :class="{ active: activeTab === 'options' }"
        @click="activeTab = 'options'"
      >
        选项设置
      </button>
      <button 
        class="tab-btn" 
        :class="{ active: activeTab === 'result' }"
        @click="activeTab = 'result'"
      >
        结果
      </button>
    </div>

    <div class="calculator-layout">
      <!-- 左侧：牌型选择区域 -->
      <div class="input-section" :class="{ 'mobile-hidden': isMobile && activeTab !== 'input' }">
        <!-- 牌桌区域 -->
        <div class="card-section">
          <h3 class="section-title">牌桌</h3>
          <div class="pai-grid">
            <div v-for="row in paiName" :key="row[0]" class="pai-row">
              <pai-select 
                v-for="pai in row" 
                :key="pai" 
                :name="pai" 
                @click="add(pai)" 
                :class="{ disabled: isDisable[pai] }"
                class="pai-tile"
              />
            </div>
          </div>
        </div>

        <!-- 手牌显示 -->
        <div class="hand-section">
          <div class="hand-group">
            <div class="hand-header">
              <span>手牌 ({{ hand.length }})</span>
              <button class="clear-btn" @click="clearAll" v-if="hand.length > 0">清空</button>
            </div>
            <div class="hand-display" :class="{ empty: hand.length === 0 }">
              <pai-select 
                v-for="(pai, index) in hand" 
                :key="index" 
                :name="pai" 
                @click="removeSingle(hand, pai)"
                class="pai-tile small"
              />
              <div v-if="hand.length === 0" class="empty-text">点击上方牌型添加</div>
            </div>
          </div>

          <!-- 副露区域 -->
          <div class="hand-group">
            <div class="hand-header">
              <span>副露 ({{ furo.length }})</span>
            </div>
            <div class="hand-display" :class="{ empty: furo.length === 0 }">
              <block-select 
                v-for="(item, index) in furo" 
                :key="index"
                :type="item.type" 
                :name="item.name" 
                @click="removeMulti(item)"
                class="furo-block"
              />
              <div v-if="furo.length === 0" class="empty-text">暂无副露</div>
            </div>
          </div>

          <!-- 宝牌区域 -->
          <div class="hand-group">
            <div class="hand-header">
              <span>宝牌指示牌 ({{ dora.length }}/5)</span>
            </div>
            <div class="hand-display" :class="{ empty: dora.length === 0 }">
              <pai-select 
                v-for="(pai, index) in dora" 
                :key="index" 
                :name="pai" 
                @click="removeSingle(dora, pai)"
                class="pai-tile small"
              />
              <div v-if="dora.length === 0" class="empty-text">点击牌型添加宝牌</div>
            </div>
          </div>

          <!-- 里宝牌区域 -->
          <div class="hand-group">
            <div class="hand-header">
              <span>里宝牌指示牌 ({{ ura.length }}/5)</span>
            </div>
            <div class="hand-display" :class="{ empty: ura.length === 0 }">
              <pai-select 
                v-for="(pai, index) in ura" 
                :key="index" 
                :name="pai" 
                @click="removeSingle(ura, pai)"
                class="pai-tile small"
              />
              <div v-if="ura.length === 0" class="empty-text">点击牌型添加里宝牌</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 中间：选项设置区域 -->
      <div class="options-section" :class="{ 'mobile-hidden': isMobile && activeTab !== 'options' }">
        <div class="card-section">
          <h3 class="section-title">游戏设置</h3>
          
          <div class="option-group">
            <label class="option-label">加入类型</label>
            <div class="radio-group">
              <label 
                v-for="opt in optionMode" 
                :key="opt.value" 
                class="radio-btn"
                :class="{ active: mode === opt.value }"
              >
                <input type="radio" v-model="mode" :value="opt.value" />
                <span>{{ opt.label }}</span>
              </label>
            </div>
          </div>

          <div class="option-group">
            <label class="option-label">和了方式</label>
            <div class="radio-group">
              <label 
                v-for="opt in optionAgariWay" 
                :key="opt.value" 
                class="radio-btn"
                :class="{ active: agariWay === opt.value }"
              >
                <input type="radio" v-model="agariWay" :value="opt.value" />
                <span>{{ opt.label }}</span>
              </label>
            </div>
          </div>

          <div class="option-group">
            <label class="option-label">场风</label>
            <div class="radio-group">
              <label 
                v-for="opt in optionWind" 
                :key="opt.value" 
                class="radio-btn"
                :class="{ active: field === opt.value }"
              >
                <input type="radio" v-model="field" :value="opt.value" />
                <span>{{ opt.label }}</span>
              </label>
            </div>
          </div>

          <div class="option-group">
            <label class="option-label">自风</label>
            <div class="radio-group">
              <label 
                v-for="opt in optionWind" 
                :key="opt.value" 
                class="radio-btn"
                :class="{ active: seat === opt.value }"
              >
                <input type="radio" v-model="seat" :value="opt.value" />
                <span>{{ opt.label }}</span>
              </label>
            </div>
          </div>

          <div class="input-group">
            <label class="option-label">赤宝牌</label>
            <input 
              type="number" 
              v-model.number="red" 
              min="0" 
              class="number-input"
              placeholder="0"
            />
          </div>

          <div class="input-group">
            <label class="option-label">本场</label>
            <input 
              type="number" 
              v-model.number="ponba" 
              min="0" 
              class="number-input"
              placeholder="0"
            />
          </div>
        </div>

        <!-- 役种选择 -->
        <div class="card-section">
          <h3 class="section-title">役种选择</h3>
          <div class="yaku-grid">
            <label 
              v-for="item in yakuName" 
              :key="item.value" 
              class="yaku-checkbox"
              :class="{ 
                active: yakus.includes(item.value),
                disabled: isYakuDisable[item.value]
              }"
            >
              <input 
                type="checkbox" 
                :value="item.value" 
                v-model="yakus"
                :disabled="isYakuDisable[item.value]"
              />
              <span>{{ item.name }}</span>
            </label>
          </div>
        </div>
      </div>

      <!-- 右侧：结果区域 -->
      <div class="result-section" :class="{ 'mobile-hidden': isMobile && activeTab !== 'result' }">
        <div class="card-section result-card">
          <h3 class="section-title">计算结果</h3>
          
          <div v-if="calculateEnable" class="result-content">
            <div v-if="isTrueAgari" class="result-success">
              <div class="point-display">
                <div v-if="result.pointType == 2" class="point-multi">
                  <span class="point-number">{{ result.point1 }}</span>
                  <span class="point-separator">/</span>
                  <span class="point-number">{{ result.point2 }}</span>
                </div>
                <div v-else-if="result.pointType == 0" class="point-all">
                  <span class="point-number">{{ result.point1 }}</span>
                  <span class="point-label">ALL</span>
                </div>
                <div v-else class="point-single">
                  <span class="point-number">{{ result.point1 }}</span>
                </div>
              </div>

              <div class="score-info" v-if="!result.isYakuman">
                <span class="han">{{ result.han }}翻</span>
                <span v-if="needFu" class="fu">{{ result.fu }}符</span>
                <span class="man-type">{{ manName }}</span>
              </div>
              <div class="yakuman-info" v-else>
                <span class="yakuman">{{ result.han }}倍役满</span>
              </div>

              <div class="yaku-list">
                <h4>达成役种:</h4>
                <ul>
                  <li v-for="(name, index) in result.yaku" :key="index" class="yaku-item">
                    {{ name }}
                  </li>
                </ul>
              </div>

              <div v-if="needFu" class="fu-detail">
                <h4>符计算详情:</h4>
                <ul>
                  <li v-for="(name, index) in result.fuMessages" :key="index" class="fu-item">
                    {{ name }}
                  </li>
                </ul>
              </div>
            </div>

            <div v-else class="result-empty">
              <div class="empty-icon">🚫</div>
              <div class="empty-text">无役或无和牌型</div>
            </div>
          </div>

          <div v-else class="result-empty">
            <div class="empty-icon">🀄</div>
            <div class="empty-text">请添加完整手牌<br>(需要 {{ 14 - furo.length * 3 }} 张牌)</div>
          </div>

          <button 
            class="calculate-btn" 
            @click="myCalculate" 
            :disabled="!calculateEnable"
          >
            {{ calculateEnable ? '计算得分' : '手牌不完整' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 移动端浮动操作按钮 -->
    <div v-if="isMobile" class="floating-actions">
      <button 
        class="fab-btn primary" 
        @click="myCalculate" 
        :disabled="!calculateEnable"
      >
        🧮 计算
      </button>
      <button class="fab-btn secondary" @click="clearAll">
        🗑️ 清空
      </button>
    </div>

    <!-- 设置弹窗 -->
    <div v-if="showSetting" class="modal-overlay" @click="closeModalOnBackdrop">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>自定义设置</h3>
          <button class="close-btn" @click="showSetting = false">×</button>
        </div>
        <div class="modal-body">
          <div class="setting-grid">
            <div class="setting-item">
              <label>食断</label>
              <div class="radio-group">
                <label v-for="o in settings[0]" :key="o.value" class="radio-btn">
                  <input type="radio" v-model="ruleLocal.shiDuan" :value="o.value" />
                  <span>{{ o.label }}</span>
                </label>
              </div>
            </div>

            <div class="setting-item">
              <label>多倍役满</label>
              <div class="radio-group">
                <label v-for="o in settings[0]" :key="o.value" class="radio-btn">
                  <input type="radio" v-model="ruleLocal.duoBeiYiMan" :value="o.value" />
                  <span>{{ o.label }}</span>
                </label>
              </div>
            </div>

            <div class="setting-item">
              <label>复合役满</label>
              <div class="radio-group">
                <label v-for="o in settings[0]" :key="o.value" class="radio-btn">
                  <input type="radio" v-model="ruleLocal.fuHeYiMan" :value="o.value" />
                  <span>{{ o.label }}</span>
                </label>
              </div>
            </div>

            <div class="setting-item">
              <label>连风雀头</label>
              <div class="radio-group">
                <label v-for="o in settings[1]" :key="o.value" class="radio-btn">
                  <input type="radio" v-model="ruleLocal.lianFeng4" :value="o.value" />
                  <span>{{ o.label }}</span>
                </label>
              </div>
            </div>

            <div class="setting-item">
              <label>13翻及以上</label>
              <div class="radio-group">
                <label v-for="o in settings[2]" :key="o.value" class="radio-btn">
                  <input type="radio" v-model="ruleLocal.allowLeiMan" :value="o.value" />
                  <span>{{ o.label }}</span>
                </label>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-primary" @click="saveSettings">保存设置</button>
        </div>
      </div>
    </div>

    <!-- 关于弹窗 -->
    <div v-if="showInfo" class="modal-overlay" @click="closeModalOnBackdrop">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>关于</h3>
          <button class="close-btn" @click="showInfo = false">×</button>
        </div>
        <div class="modal-body about-content">
          <div class="about-section">
            <p>本项目采用 Vue 构建，核心逻辑使用 JavaScript 实现，并在 Github 上开源。</p>
            <a href="https://github.com/linlexiao0/mahjong-vue" target="_blank" class="link">GitHub 项目地址</a>
          </div>

          <div class="about-section">
            <h4>素材来源</h4>
            <p>牌画素材来自 <a href="https://github.com/lietxia/mahjong_graphic" target="_blank" class="link">mahjong_graphic</a>，以「M+字型授權條款」授权。</p>
          </div>

          <div class="about-section">
            <h4>功能特性</h4>
            <ul>
              <li>支持自定义规则（食断、役满等）</li>
              <li>移动端优化界面</li>
              <li>实时计分计算</li>
            </ul>
          </div>

          <div class="about-section">
            <h4>联系方式</h4>
            <p>如有建议或想法，欢迎在 GitHub 提交 Issue 或联系：
              <a href="mailto:linlexiao2007@outlook.com" class="link">linlexiao2007@outlook.com</a>
            </p>
          </div>

          <div class="about-section">
            <h4>开发计划</h4>
            <ol>
              <li>🎨 改进 UI 设计</li>
              <li>📝 编写测试用例</li>
              <li>⚡ 性能优化</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PaiSelect from '../components/PaiSelect.vue'
import BlockSelect from '../components/BlockSelect.vue'
import { next, getType, getNumber } from '@/store/util'
import { Calculator } from '@/store/calc'
import { Rule, Result } from '@/store/definition'
import { 
  PositionType, Pai, Block, BlockType, RIICHI, DOUBLE_RIICHI, IPPATSU, 
  HAITEI_RAOYUE, HOUTEI_RAOYUI, RINNSHANN_KAIHOU, CHANKAN, TENHOU, 
  CHIIHOU, TSUMO, RON, State, PaiType 
} from "@/store/types"

interface Option {
  label: string
  value: string | number
}

export default defineComponent({
  name: 'CalculatorView',
  components: {
    PaiSelect,
    BlockSelect,
  },
  props: {
    rule: Object as () => Rule
  },
  data() {
    return {
      activeTab: 'input',
      isMobile: window.innerWidth <= 768,
      showSetting: false,
      showInfo: false,
      ruleLocal: new Rule(),
      settings: [
        [{ value: 1, label: '有' }, { value: 0, label: '无' }],
        [{ value: 0, label: '2符' }, { value: 1, label: '4符' }],
        [{ value: 1, label: '累计役满' }, { value: 0, label: '三倍满' }],
      ],
      paiName: [
        ['1p', '2p', '3p', '4p', '5p', '6p', '7p', '8p', '9p'],
        ['1s', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s'],
        ['1m', '2m', '3m', '4m', '5m', '6m', '7m', '8m', '9m'],
        ['1z', '2z', '3z', '4z', '5z', '6z', '7z']
      ],
      optionMode: [
        { label: "手牌", value: "pai" },
        { label: "吃", value: "chi" },
        { label: "碰", value: "pon" },
        { label: "杠", value: "kan" },
        { label: "暗杠", value: "ankan" },
        { label: "宝牌指示牌", value: "dora" },
        { label: "里宝牌指示牌", value: "ura" },
      ] as Option[],
      optionAgariWay: [
        { label: "自摸", value: "tsumo" },
        { label: "荣和", value: "ron" },
      ] as Option[],
      optionWind: [
        { label: "东", value: "east" },
        { label: "南", value: "south" },
        { label: "西", value: "west" },
        { label: "北", value: "north" },
      ] as Option[],
      yakuName: [
        { value: "riichi", name: "立直" },
        { value: "double-riichi", name: "双立直" },
        { value: "ippatsu", name: "一发" },
        { value: "haite", name: "海底捞月" },
        { value: "houte", name: "河底摸鱼" },
        { value: "rinnshann", name: "岭上开花" },
        { value: "chankan", name: "抢杠" },
        { value: "tenhou", name: "天和" },
        { value: "chiihou", name: "地和" },
      ],
      hand: [] as string[],
      furo: [] as Array<{ type: string, name: string }>,
      dora: [] as string[],
      ura: [] as string[],
      yakus: [] as string[],
      mode: "pai",
      agariWay: "tsumo",
      field: "east",
      seat: "east",
      red: 0,
      ponba: 0,
      result: new Result(),
    }
  },
  computed: {
    isDisable(): Record<string, boolean> {
      const paiLeft: Record<string, number> = {
        "1p": 4, "2p": 4, "3p": 4, "4p": 4, "5p": 4, "6p": 4, "7p": 4, "8p": 4, "9p": 4,
        "1s": 4, "2s": 4, "3s": 4, "4s": 4, "5s": 4, "6s": 4, "7s": 4, "8s": 4, "9s": 4,
        "1m": 4, "2m": 4, "3m": 4, "4m": 4, "5m": 4, "6m": 4, "7m": 4, "8m": 4, "9m": 4,
        "1z": 4, "2z": 4, "3z": 4, "4z": 4, "5z": 4, "6z": 4, "7z": 4,
      }
      const rt: Record<string, boolean> = {}
      Object.keys(paiLeft).forEach(key => rt[key] = false)

      // 计算剩余牌数
      for (const p of this.hand) paiLeft[p]--
      for (const p of this.dora) paiLeft[p]--
      for (const p of this.ura) paiLeft[p]--
      
      for (const x of this.furo) {
        if (x.type === 'pon') {
          paiLeft[x.name] -= 3
        } else if (x.type === 'chi') {
          paiLeft[x.name]--
          paiLeft[next(x.name)]--
          paiLeft[next(next(x.name))]--
        } else {
          paiLeft[x.name] -= 4
        }
      }

      if (this.mode === "pai") {
        if (this.hand.length === (14 - this.furo.length * 3)) {
          Object.keys(rt).forEach(name => rt[name] = true)
          return rt
        }
        Object.keys(rt).forEach(name => {
          rt[name] = paiLeft[name] === 0
        })
      } else if (this.mode === 'dora') {
        if (this.dora.length === 5) {
          Object.keys(rt).forEach(name => rt[name] = true)
          return rt
        }
        Object.keys(rt).forEach(name => {
          rt[name] = paiLeft[name] === 0
        })
      } else if (this.mode === 'ura') {
        if (this.ura.length === 5) {
          Object.keys(rt).forEach(name => rt[name] = true)
          return rt
        }
        Object.keys(rt).forEach(name => {
          rt[name] = paiLeft[name] === 0
        })
      } else {
        const maxSize = Math.floor((14 - this.hand.length) / 3)
        if (this.furo.length === maxSize) {
          Object.keys(rt).forEach(name => rt[name] = true)
          return rt
        }
        if (this.mode === "chi") {
          Object.keys(rt).forEach(name => {
            const num = parseInt(name[0])
            const type = name[1]
            if (num > 7 || type === 'z') {
              rt[name] = true
            } else {
              rt[name] = paiLeft[name] === 0 || 
                       paiLeft[next(name)] === 0 || 
                       paiLeft[next(next(name))] === 0
            }
          })
        } else if (this.mode === "pon") {
          Object.keys(rt).forEach(name => {
            rt[name] = paiLeft[name] < 3
          })
        } else {
          Object.keys(rt).forEach(name => {
            rt[name] = paiLeft[name] < 4
          })
        }
      }
      return rt
    },
    isYakuDisable(): Record<string, boolean> {
      const stat: Record<string, boolean> = {}
      for (const obj of this.yakuName) {
        stat[obj.value] = false
      }

      let isMenzen = true
      let haveFuro = false
      let haveKan = false

      for (const b of this.furo) {
        haveFuro = true
        if (b.type !== 'ankan') {
          isMenzen = false
        }
        if (b.type === 'kan' || b.type === 'ankan') {
          haveKan = true
        }
      }

      if (this.agariWay === 'tsumo') {
        stat['chankan'] = true
        stat['houte'] = true
      }
      if (this.agariWay === 'ron') {
        stat['rinnshann'] = true
        stat['haite'] = true
        stat['tenhou'] = true
        stat['chiihou'] = true
      }

      if (haveFuro) {
        stat['tenhou'] = true
        stat['chiihou'] = true
      }

      if (!isMenzen) {
        stat['riichi'] = true
        stat['double-riichi'] = true
        stat['ippatsu'] = true
      }

      if (!haveKan) {
        stat['rinnshann'] = true
      }

      if (this.yakus.includes('riichi')) {
        stat['double-riichi'] = true
      } else if (this.yakus.includes('double-riichi')) {
        stat['riichi'] = true
      } else {
        stat['ippatsu'] = true
      }

      if (this.seat === 'east') {
        stat['chiihou'] = true
      } else {
        stat['tenhou'] = true
      }

      return stat
    },
    needFu(): boolean {
      if (this.result.manType === 0) return true
      if (this.result.manType >= 2) return false
      if (this.result.han === 5) return false
      return true
    },
    manName(): string {
      const names = ['', '满贯', '跳满', '倍满', '三倍满', '累计役满']
      return names[this.result.manType] || ''
    },
    calculateEnable(): boolean {
      return this.hand.length + this.furo.length * 3 === 14
    },
    isTrueAgari(): boolean {
      if (this.result.han === 0) return false

      let hasExceptDora = false
      for (const name of this.result.yaku) {
        if (name.startsWith("宝牌") || name.startsWith("里宝牌") || 
            name.startsWith("赤宝牌") || name.startsWith("红宝牌")) {
          continue
        }
        hasExceptDora = true
      }
      return hasExceptDora
    }
  },
  methods: {
    add(name: string) {
      if (!this.isDisable[name]) {
        if (this.mode === 'pai') this.addSingle(this.hand, name)
        else if (this.mode === 'dora') this.addSingle(this.dora, name)
        else if (this.mode === 'ura') this.addSingle(this.ura, name)
        else this.addMulti(name)
      }
    },
    addSingle(obj: string[], name: string) {
      obj.push(name)
    },
    addMulti(name: string) {
      this.furo.push({ type: this.mode, name: name })
    },
    removeSingle(obj: string[], name: string) {
      const index = obj.indexOf(name)
      if (index > -1) {
        obj.splice(index, 1)
      }
    },
    removeMulti(item: { type: string, name: string }) {
      const index = this.furo.findIndex(x => x === item)
      if (index > -1) {
        this.furo.splice(index, 1)
      }
    },
    clearAll() {
      this.hand = []
      this.furo = []
      this.ura = []
      this.yakus = []
      this.mode = 'pai'
      this.agariWay = 'tsumo'
      this.field = 'east'
      this.seat = 'east'
      this.red = 0
      this.ponba = 0
      this.result = new Result()
    },
    saveSettings() {
      this.ruleLocal = Object.assign({}, this.ruleLocal)
      this.$emit('update-rule', this.ruleLocal)
      this.showSetting = false
    },
    closeModalOnBackdrop(event: MouseEvent) {
      if (event.target === event.currentTarget) {
        this.showSetting = false
        this.showInfo = false
      }
    },
    myCalculate() {
      function cvtWind(x: string): PositionType {
        if (x === 'east') return PositionType.EAST
        if (x === 'west') return PositionType.WEST
        if (x === 'south') return PositionType.SOUTH
        if (x === 'north') return PositionType.NORTH
        return PositionType.EAST
      }
      function cvtPai(s: string): Pai {
        const type = getType(s) as PaiType
        return new Pai(type, getNumber(s))
      }
      function cvtFuro(s: { type: string, name: string }): Block {
        let open = true
        let localType = BlockType.TRI
        if (s.type === "ankan") open = false

        if (s.type === "chi") localType = BlockType.SEQ
        else if (s.type === "pon") localType = BlockType.TRI
        else localType = BlockType.QUAD
        const type = getType(s.name) as PaiType
        return new Block(localType, type, getNumber(s.name), open)
      }
      function cvtYaku(x: string): any {
        if (x === "riichi") return RIICHI
        if (x === "double-riichi") return DOUBLE_RIICHI
        if (x === "ippatsu") return IPPATSU
        if (x === "haite") return HAITEI_RAOYUE
        if (x === "houte") return HOUTEI_RAOYUI
        if (x === "rinnshann") return RINNSHANN_KAIHOU
        if (x === "chankan") return CHANKAN
        if (x === "tenhou") return TENHOU
        if (x === "chiihou") return CHIIHOU
      }
      
      const tAgariWay = this.agariWay === 'tsumo' ? TSUMO : RON
      const tSeat = cvtWind(this.seat)
      const tField = cvtWind(this.field)

      let tPai: Pai[] = []
      for (const p of this.hand) tPai.push(cvtPai(p))

      const tAgariPai = tPai[tPai.length - 1]
      tPai.splice(tPai.length - 1, 1)

      let tDora: Pai[] = []
      for (const p of this.dora) tDora.push(cvtPai(p))
      let tUra: Pai[] = []
      for (const p of this.ura) tUra.push(cvtPai(p))

      let tBlock: Block[] = []
      for (const b of this.furo) tBlock.push(cvtFuro(b))

      let tYaku: any[] = []
      for (const y of this.yakus) tYaku.push(cvtYaku(y))

      const s = new State(
        tField, tSeat, tYaku, tAgariWay, tPai, tBlock, tDora, tUra, tAgariPai, this.red
      )

      const c = new Calculator()
      const ruleToUse = this.ruleLocal || this.rule
      this.result = c.calculate(s, ruleToUse)

      if (this.agariWay === 'tsumo') {
        this.result.point1 += 100 * this.ponba
        this.result.point2 += 100 * this.ponba
      } else {
        this.result.point1 += 300 * this.ponba
      }

      // 移动端自动切换到结果标签
      if (this.isMobile) {
        this.activeTab = 'result'
      }
    },
    handleResize() {
      this.isMobile = window.innerWidth <= 768
    }
  },
  mounted() {
    window.addEventListener('resize', this.handleResize)
    if (this.rule) {
      this.ruleLocal = Object.assign(new Rule(), this.rule)
    }
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize)
  }
})
</script>

<style scoped>
.calculator-view {
  width: 100%;
}

/* 头部 */
.view-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: var(--card-bg, #fff);
  border-radius: var(--radius, 12px);
  margin-bottom: 1rem;
  box-shadow: var(--shadow, 0 2px 8px rgba(0, 0, 0, 0.1));
}

.app-title {
  font-size: 1.25rem;
  font-weight: bold;
  color: var(--primary-color, #42b983);
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 0.5rem;
}

.header-actions .icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: var(--radius-sm, 6px);
  transition: var(--transition);
  font-size: 1.2rem;
  min-width: 40px;
  min-height: 40px;
}

.header-actions .icon-btn:hover {
  background: rgba(66, 185, 131, 0.1);
  transform: scale(1.05);
}

/* 移动端标签页 */
.mobile-tabs {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem;
  background: var(--card-bg, #fff);
  border-radius: var(--radius, 12px);
  margin-bottom: 1rem;
  box-shadow: var(--shadow, 0 2px 8px rgba(0, 0, 0, 0.1));
}

.tab-btn {
  flex: 1;
  padding: 0.75rem 0.5rem;
  border: none;
  background: transparent;
  color: var(--text-secondary, #666);
  font-weight: 500;
  border-radius: var(--radius-sm, 6px);
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-btn.active {
  background: var(--primary-color, #42b983);
  color: white;
}

/* 布局 */
.calculator-layout {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}

/* 卡片区域 */
.card-section {
  background: var(--card-bg, #fff);
  border-radius: var(--radius, 12px);
  padding: 1rem;
  box-shadow: var(--shadow, 0 2px 8px rgba(0, 0, 0, 0.1));
  margin-bottom: 1rem;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary, #333);
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--primary-color, #42b983);
}

/* 牌桌网格 */
.pai-grid {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.pai-row {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
}

.pai-tile {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.pai-tile:hover:not(.disabled) {
  transform: translateY(-2px);
}

.pai-tile.disabled {
  opacity: 0.4;
  cursor: not-allowed;
  filter: grayscale(100%);
}

.pai-tile.small {
  transform: scale(0.8);
}

/* 手牌区域 */
.hand-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.hand-group {
  background: var(--card-bg, #fff);
  border-radius: var(--radius, 12px);
  padding: 0.75rem;
  box-shadow: var(--shadow, 0 2px 8px rgba(0, 0, 0, 0.1));
}

.hand-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.clear-btn {
  background: #ff4757;
  color: white;
  border: none;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-sm, 6px);
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.2s ease;
}

.clear-btn:hover {
  background: #e84118;
  transform: scale(1.05);
}

.hand-display {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  min-height: 3rem;
  align-items: center;
}

.hand-display.empty {
  background: var(--background, #f8f9fa);
  border: 2px dashed var(--border-color, #e0e0e0);
  border-radius: var(--radius-sm, 6px);
  justify-content: center;
  padding: 1rem;
}

.empty-text {
  color: var(--text-secondary, #666);
  font-size: 0.9rem;
  text-align: center;
}

.furo-block {
  background: var(--background, #f8f9fa);
  padding: 0.25rem;
  border-radius: var(--radius-sm, 6px);
}

/* 选项区域 */
.option-group {
  margin-bottom: 1rem;
}

.option-label {
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: var(--text-primary, #333);
}

.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.radio-btn {
  flex: 1;
  min-width: 60px;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--border-color, #e0e0e0);
  border-radius: var(--radius-sm, 6px);
  cursor: pointer;
  text-align: center;
  transition: all 0.2s ease;
  background: var(--card-bg, #fff);
}

.radio-btn input[type="radio"] {
  display: none;
}

.radio-btn.active {
  background: var(--primary-color, #42b983);
  color: white;
  border-color: var(--primary-color, #42b983);
  font-weight: 600;
}

.radio-btn:not(.active):hover {
  border-color: var(--primary-color, #42b983);
  background: rgba(66, 185, 131, 0.05);
}

.input-group {
  margin-bottom: 1rem;
}

.number-input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--border-color, #e0e0e0);
  border-radius: var(--radius-sm, 6px);
  font-size: 1rem;
  transition: all 0.2s ease;
}

.number-input:focus {
  outline: none;
  border-color: var(--primary-color, #42b983);
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

/* 役种网格 */
.yaku-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 0.5rem;
}

.yaku-checkbox {
  padding: 0.5rem;
  border: 1px solid var(--border-color, #e0e0e0);
  border-radius: var(--radius-sm, 6px);
  cursor: pointer;
  text-align: center;
  transition: all 0.2s ease;
  background: var(--card-bg, #fff);
  font-size: 0.9rem;
}

.yaku-checkbox input[type="checkbox"] {
  display: none;
}

.yaku-checkbox.active {
  background: var(--primary-color, #42b983);
  color: white;
  border-color: var(--primary-color, #42b983);
  font-weight: 600;
}

.yaku-checkbox.disabled {
  opacity: 0.4;
  cursor: not-allowed;
  background: var(--background, #f8f9fa);
}

.yaku-checkbox:not(.active):not(.disabled):hover {
  border-color: var(--primary-color, #42b983);
  background: rgba(66, 185, 131, 0.05);
}

/* 结果区域 */
.result-card {
  display: flex;
  flex-direction: column;
  height: fit-content;
}

.result-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.result-success {
  animation: slideIn 0.3s ease;
}

.point-display {
  text-align: center;
  padding: 1rem;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
  color: white;
  border-radius: var(--radius, 12px);
  margin-bottom: 0.5rem;
}

.point-multi,
.point-single,
.point-all {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.point-number {
  font-size: 2rem;
  font-weight: bold;
  font-family: 'Courier New', monospace;
}

.point-label {
  font-size: 1.2rem;
  font-weight: 600;
}

.point-separator {
  font-size: 1.5rem;
  font-weight: 300;
}

.score-info {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
  font-size: 0.95rem;
}

.han,
.fu,
.man-type {
  background: var(--background, #f8f9fa);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm, 6px);
  font-weight: 500;
}

.yakuman-info {
  text-align: center;
  padding: 0.75rem;
  background: #ff4757;
  color: white;
  border-radius: var(--radius, 12px);
  font-weight: bold;
  font-size: 1.1rem;
}

.yaku-list,
.fu-detail {
  background: var(--background, #f8f9fa);
  padding: 0.75rem;
  border-radius: var(--radius-sm, 6px);
}

.yaku-list h4,
.fu-detail h4 {
  margin-bottom: 0.5rem;
  color: var(--text-primary, #333);
  font-size: 0.95rem;
}

.yaku-item,
.fu-item {
  padding: 0.25rem 0;
  color: var(--text-secondary, #666);
  font-size: 0.9rem;
}

.result-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  text-align: center;
  gap: 0.5rem;
  min-height: 150px;
}

.empty-icon {
  font-size: 3rem;
  opacity: 0.5;
}

.empty-text {
  color: var(--text-secondary, #666);
  line-height: 1.5;
}

/* 按钮样式 */
.calculate-btn {
  width: 100%;
  padding: 0.75rem;
  background: var(--primary-color, #42b983);
  color: white;
  border: none;
  border-radius: var(--radius-sm, 6px);
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: auto;
}

.calculate-btn:hover:not(:disabled) {
  background: var(--primary-dark, #349a6b);
  transform: translateY(-1px);
  box-shadow: var(--shadow, 0 2px 8px rgba(0, 0, 0, 0.1));
}

.calculate-btn:disabled {
  background: var(--border-color, #e0e0e0);
  color: var(--text-secondary, #666);
  cursor: not-allowed;
  opacity: 0.6;
}

/* 移动端浮动按钮 */
.floating-actions {
  position: fixed;
  bottom: 4rem;
  left: 0;
  right: 0;
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid var(--border-color, #e0e0e0);
  z-index: 100;
}

.fab-btn {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: var(--radius-sm, 6px);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.fab-btn.primary {
  background: var(--primary-color, #42b983);
  color: white;
}

.fab-btn.secondary {
  background: var(--background, #f8f9fa);
  color: var(--text-primary, #333);
  border: 1px solid var(--border-color, #e0e0e0);
}

.fab-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.fab-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: var(--shadow, 0 2px 8px rgba(0, 0, 0, 0.1));
}

/* 模态框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease;
  padding: 1rem;
}

.modal-content {
  background: var(--card-bg, #fff);
  border-radius: var(--radius, 12px);
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: var(--shadow-lg, 0 4px 16px rgba(0, 0, 0, 0.15));
  animation: slideUp 0.3s ease;
}

.modal-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--border-color, #e0e0e0);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-header h3 {
  font-size: 1.25rem;
  color: var(--text-primary, #333);
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-secondary, #666);
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: var(--transition);
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.05);
  color: var(--text-primary, #333);
}

.modal-body {
  padding: 1.5rem;
}

.modal-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--border-color, #e0e0e0);
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}

/* 设置表单样式 */
.setting-grid {
  display: grid;
  gap: 1.25rem;
}

.setting-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.setting-item label {
  font-weight: 500;
  color: var(--text-primary, #333);
  font-size: 0.95rem;
}

/* 按钮样式 */
.btn-primary {
  background: var(--primary-color, #42b983);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-sm, 6px);
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
  font-size: 1rem;
}

.btn-primary:hover {
  background: var(--primary-dark, #349a6b);
  transform: translateY(-1px);
}

.btn-primary:active {
  transform: translateY(0);
}

/* 关于内容样式 */
.about-content {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.about-section h4 {
  color: var(--text-primary, #333);
  font-size: 1.05rem;
  margin-bottom: 0.5rem;
}

.about-section p {
  color: var(--text-secondary, #666);
  line-height: 1.6;
}

.about-section ul,
.about-section ol {
  padding-left: 1.25rem;
  color: var(--text-secondary, #666);
  line-height: 1.7;
}

.about-section li {
  margin-bottom: 0.25rem;
}

.link {
  color: var(--primary-color, #42b983);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition);
}

.link:hover {
  text-decoration: underline;
  color: var(--primary-dark, #349a6b);
}

/* 动画 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .calculator-layout {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .calculator-layout {
    grid-template-columns: 1fr;
  }

  .mobile-hidden {
    display: none !important;
  }

  .card-section {
    padding: 0.75rem;
  }

  .section-title {
    font-size: 1rem;
  }

  .point-number {
    font-size: 1.75rem;
  }

  .yaku-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .floating-actions {
    bottom: 3.5rem;
  }

  .modal-content {
    margin: 0.5rem;
    max-height: 85vh;
  }

  .modal-header {
    padding: 1rem 1.25rem;
  }

  .modal-body {
    padding: 1.25rem;
  }

  .setting-grid {
    gap: 1rem;
  }

  .radio-group {
    flex-direction: column;
  }

  .radio-btn {
    width: 100%;
    justify-content: center;
  }
}

/* 触摸设备优化 */
@media (hover: none) and (pointer: coarse) {
  .pai-tile,
  .radio-btn,
  .yaku-checkbox,
  .calculate-btn,
  .clear-btn,
  .icon-btn,
  .fab-btn,
  .close-btn,
  .btn-primary {
    min-height: 44px;
    min-width: 44px;
  }
}

/* 可访问性增强 */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* 焦点样式 */
button:focus-visible,
a:focus-visible,
input:focus-visible {
  outline: 2px solid var(--primary-color, #42b983);
  outline-offset: 2px;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--border-color, #e0e0e0);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--text-secondary, #666);
}
</style>
